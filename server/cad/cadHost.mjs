// Runs inside a Node worker thread: loads the .NET WebAssembly runtime from files on disk and
// reads drawings sent by the thread that started it (InfraLens's CAD reader).
//
// The runtime is a `browser-wasm` build; its loader recognises Node and reads its files with `fs`
// (every one of them a file: URL). Nothing here or in it may reach the network: the network
// globals are removed from this worker before the runtime loads, and the modules that could open a
// connection are refused to it, so any code path that would use one fails instead of going out.
// They are this worker's own; the thread that started it keeps its.
import Module from 'node:module';
import { parentPort, workerData } from 'node:worker_threads';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

for (const name of ['fetch', 'WebSocket', 'XMLHttpRequest', 'EventSource']) delete globalThis[name];

// And no module that could open a connection or start a process can be loaded in this worker,
// by whatever require the runtime makes for itself: Node's own, or a package named `ws` that
// Emscripten's socket emulation would look for in every folder above this one. (This worker's
// module system is its own; the thread that started it is untouched.)
// Node's private modules behind them (`_http_client`, `_tls_wrap`) and its test runner, which starts
// processes, too (the S1.4 review of the offline lock).
const refused = /^(?:node:)?(?:https?|http2|net|tls|dgram|dns|child_process|cluster|inspector|worker_threads|ws|test|_http_\w+|_tls_\w+|_stream_wrap)(?:\/|$)/;
const refuse = (what) => {
  throw new Error(`InfraLens is offline by design: the CAD runtime asked for ${what}`);
};
const load = Module._load;
Module._load = function (request, ...rest) {
  if (refused.test(String(request))) refuse(`the module "${request}"`);
  return load.call(this, request, ...rest);
};
// `import()` does not go through Module._load: the module system's own hooks see it, and `require`
// too: a dynamic import of a socket module would otherwise be let through. Where the hooks are not there
// (Node before 22.15), the other doors above still are.
if (typeof Module.registerHooks === 'function') {
  Module.registerHooks({
    resolve(specifier, context, next) {
      if (refused.test(String(specifier))) refuse(`the module "${specifier}"`);
      return next(specifier, context);
    },
  });
}
// The same for the ways round `require`: internal bindings, native add-ons, and the built-in
// module lookup (which keeps answering for the modules the runtime does need).
for (const name of ['binding', '_linkedBinding', 'dlopen', 'execve', '_debugProcess', '_debugEnd']) process[name] = () => refuse(`process.${name}`);
// SIGUSR1 opens the inspector, which listens on a port.
const kill = process.kill.bind(process);
process.kill = (pid, signal) => (signal === 'SIGUSR1' || signal === 10 ? refuse('the inspector signal') : kill(pid, signal));
const lookup = 'getBuiltinModule';
const builtin = process[lookup]?.bind(process);
if (builtin) process[lookup] = (id) => (refused.test(String(id)) ? refuse(`the module "${id}"`) : builtin(id));

try {
  const started = performance.now();
  const { dotnet } = await import(pathToFileURL(path.join(workerData.frameworkDir, 'dotnet.js')).href);
  const runtime = await dotnet.withDiagnosticTracing(false).create();
  const exports = await runtime.getAssemblyExports(runtime.getConfig().mainAssemblyName);
  const cad = exports.InfraLens.CadWasm.Cad;
  // Synchronous calls from the managed Stream use one shared page. Only this
  // worker waits. The parent both services reads and consumes completed records.
  let channel = null;
  function exchange(request, transfers = []) {
    const state = new Int32Array(channel.shared, 0, 1);
    Atomics.store(state, 0, 0);
    channel.port.postMessage(request, transfers);
    Atomics.wait(state, 0, 0);
    if (Atomics.load(state, 0) !== 1) throw new Error('The drawing read was stopped.');
  }
  if (cad.ReadStream) runtime.setModuleImports('drawing', {
    readPage(offset, bytes) {
      exchange(offset);
      bytes.set(new Uint8Array(channel.shared, 4, bytes.length));
    },
    batch(json, view) {
      // Never retain a borrowed view of growable WebAssembly memory.
      const geometry = view.slice();
      exchange({ header: JSON.parse(json), geometry }, [geometry.buffer]);
    },
  });
  parentPort.on('message', (msg) => {
    try {
      const t0 = performance.now();
      channel = msg.stream;
      const attributes = msg.attributes === true;
      const header = JSON.parse(channel ? cad.ReadStream(channel.size, attributes) : cad.Read(new Uint8Array(msg.bytes), msg.isDwg, attributes));
      const geometry = header.ok ? cad.TakeGeometry() : new Float64Array(0);
      // A copy made by the marshaller: ours to hand over without copying again.
      const out = geometry instanceof Float64Array ? geometry : Float64Array.from(geometry);
      parentPort.postMessage({ id: msg.id, header, geometry: out, ms: performance.now() - t0 }, [out.buffer]);
    } catch (err) {
      parentPort.postMessage({ id: msg.id, header: { ok: false, error: String(err?.message ?? err) }, geometry: new Float64Array(0), ms: 0 });
    } finally {
      channel?.port.close();
      channel = null;
    }
  });
  parentPort.postMessage({ ready: true, startMs: performance.now() - started });
} catch (err) {
  parentPort.postMessage({ ready: false, error: String(err?.stack ?? err) });
}
