/* InfraLens offline lock. Put verbatim at the top of the command line and the layer
   workers by scripts/build.mjs, so it runs before any other code in them; the no-network gate
   checks that it is there, and this text is the one thing in those bundles allowed to reach what it
   closes. Rule 3: those processes make no network request, and this makes that true at run time,
   whatever a static reading of the bundle could miss. Not for the editor's extension host, which
   is VS Code's process and shared.
   - The doors themselves are closed, so that it does not matter how they are reached: a TCP or
     IPC socket cannot connect, a server cannot listen, a UDP socket cannot send, a child process
     cannot start, the process cannot replace itself, and the inspector cannot be opened. The
     closed methods cannot be put back.
   - Built-in modules: only those the bundles use. The rest are refused however they are asked for
     (require, the module system's loader, the built-in lookup, import through the loader's hooks
     where Node has them); Node's bindings are refused.
   - The network globals are removed.
   - A worker starts only from the bundle's own folders, with no loader options: each of those
     starts with this lock itself. */
(function infralensOfflineLock() {
  'use strict';
  var allowed = ['fs', 'fs/promises', 'path', 'zlib', 'url', 'crypto', 'os', 'worker_threads', 'module', 'process', 'buffer'];
  var refuse = function (what) {
    throw new Error('InfraLens is offline by design: it refused ' + what);
  };
  var seal = function (object, name, value) {
    Object.defineProperty(object, name, { value: value, writable: false, configurable: false, enumerable: false });
  };
  var Module = require('node:module');
  var path = require('node:path');
  // The doors, closed first, from the modules that own them, before anything can ask for them.
  var net = require('node:net');
  seal(net.Socket.prototype, 'connect', function () {
    refuse('a connection');
  });
  seal(net.Server.prototype, 'listen', function () {
    refuse('listening for connections');
  });
  var dgram = require('node:dgram');
  ['send', 'bind', 'connect'].forEach(function (name) {
    seal(dgram.Socket.prototype, name, function () {
      refuse('a datagram');
    });
  });
  var child = require('node:child_process');
  seal(child.ChildProcess.prototype, 'spawn', function () {
    refuse('a child process');
  });
  ['binding', '_linkedBinding', 'dlopen', 'execve', '_debugProcess', '_debugEnd', '_startProfilerIdleNotifier'].forEach(function (name) {
    seal(process, name, function () {
      refuse('process.' + name);
    });
  });
  // SIGUSR1 opens the inspector, which listens on a port: in this process or another Node one.
  var kill = process.kill.bind(process);
  seal(process, 'kill', function (pid, signal) {
    if (signal === 'SIGUSR1' || signal === 10) refuse('the inspector signal');
    return kill(pid, signal);
  });
  ['fetch', 'WebSocket', 'XMLHttpRequest', 'EventSource', 'WebTransport', 'Request', 'Response', 'Headers'].forEach(function (name) {
    delete globalThis[name];
  });
  // Built-in modules: only those the bundles use.
  var builtin = function (id) {
    var s = String(id);
    return Module.isBuiltin(s) && allowed.indexOf(s.replace(/^node:/, '')) < 0;
  };
  var load = Module._load;
  seal(Module, '_load', function (request) {
    if (builtin(request)) refuse('the module "' + request + '"');
    return load.apply(this, arguments);
  });
  if (typeof process.getBuiltinModule === 'function') {
    var lookup = process.getBuiltinModule.bind(process);
    seal(process, 'getBuiltinModule', function (id) {
      if (builtin(id)) refuse('the module "' + id + '"');
      return lookup(id);
    });
  }
  // import() goes through the loader's hooks, not _load. Node 20 and 22 before 22.15 have no
  // synchronous hooks: there an import of a refused module succeeds, and gets the closed doors.
  if (typeof Module.registerHooks === 'function') {
    Module.registerHooks({
      resolve: function (specifier, context, next) {
        if (builtin(specifier)) refuse('the module "' + specifier + '"');
        return next(specifier, context);
      },
    });
  }
  // Workers: from this bundle's folder or the DWG reader's beside it, as a file, with no options
  // that load other code first.
  var threads = require('node:worker_threads');
  var Worker = threads.Worker;
  var here = typeof __dirname === 'string' ? __dirname : null;
  var homes = here ? [here, path.resolve(here, '..', 'cad')] : [];
  var inside = function (file) {
    return homes.some(function (home) {
      var r = path.relative(home, file);
      return r !== '' && r.indexOf('..') !== 0 && !path.isAbsolute(r);
    });
  };
  seal(threads, 'Worker', class OfflineWorker extends Worker {
    constructor(file, options) {
      var o = options || {};
      if (o.eval) refuse('a worker on code given as text');
      if (o.execArgv && o.execArgv.length) refuse('a worker with options for Node');
      if (o.env && typeof o.env === 'object' && 'NODE_OPTIONS' in o.env) refuse('a worker with NODE_OPTIONS');
      var where = file && typeof file === 'object' && 'href' in file ? String(file.href) : String(file);
      if (/^file:/i.test(where)) where = require('node:url').fileURLToPath(where);
      if (!inside(path.resolve(where))) refuse('a worker from outside InfraLens');
      super(file, options);
    }
  });
  Module.syncBuiltinESMExports();
})();
"use strict";var T=require("node:worker_threads"),i=0,l=1,p=2,r=3,S=0,R=1,N=2,h=3,O=16,w=512,_=256,M=2147483647,y=process.threadCpuUsage,a=new Map;function x(n,s){for(a.has(n)&&a.delete(n),a.set(n,s);a.size>O;){let e=a.keys().next().value;if(e!==void 0)a.delete(e);else break}}if(T.parentPort){let n=T.parentPort;n.on("message",s=>{if(s.type==="cache"){x(s.key,s.names);return}let e=new Int32Array(s.sab),g=Math.max(1e3,Math.floor(s.budgetUs)),b=typeof y=="function"?y():null,I=process.cpuUsage(),L=performance.now(),A=t=>{let c;if(b&&typeof y=="function"){let o=y(b);c=o.user+o.system}else{let o=process.cpuUsage(I);c=Math.min(o.user+o.system,Math.round((performance.now()-L)*1e3))}return Math.max(0,c-t*s.nameUs)};Atomics.store(e,l,0),Atomics.store(e,p,0),Atomics.store(e,i,R),Atomics.add(e,r,1),s.names&&s.cacheKey&&x(s.cacheKey,s.names);let d;try{d=new RegExp(s.pattern,s.flags)}catch(t){Atomics.store(e,i,S),Atomics.add(e,r,1),n.postMessage({id:s.id,ok:!1,error:t instanceof Error?t.message:String(t)});return}let k=A(0);if(Atomics.store(e,p,Math.min(M,k)),Atomics.add(e,r,1),k>=g){Atomics.store(e,i,h),Atomics.add(e,r,1),n.postMessage({id:s.id,ok:!0,timedOut:!0,stoppedAtIndex:0,checkedBefore:0,mismatches:[],cpuUs:k});return}let u;if(s.names)u=s.names;else if(s.key){let t=a.get(s.key);if(!t){Atomics.store(e,i,S),Atomics.add(e,r,1),n.postMessage({id:s.id,ok:!1,error:"Internal error: cached name list was missing."});return}a.delete(s.key),a.set(s.key,t),u=t}else u=[];let U=s.allow&&s.allow.length>0?new Set(s.allow):null,C=d.global||d.sticky,f=[],m=u.length;if(Atomics.store(e,i,N),Atomics.add(e,r,1),!U&&!C)for(let t=0;t<m;t++){let c=u[t];if(e[l]=t,(t&w-1)===0||c.length>_){Atomics.store(e,l,t);let o=A(t);if(Atomics.store(e,p,Math.min(M,o)),Atomics.add(e,r,1),o>=g){Atomics.store(e,i,h),Atomics.add(e,r,1),n.postMessage({id:s.id,ok:!0,timedOut:!0,stoppedAtIndex:t,checkedBefore:t,mismatches:f,cpuUs:o});return}}d.test(c)||f.push(t)}else for(let t=0;t<m;t++){let c=u[t];if(e[l]=t,(t&w-1)===0||c.length>_){Atomics.store(e,l,t);let o=A(t);if(Atomics.store(e,p,Math.min(M,o)),Atomics.add(e,r,1),o>=g){Atomics.store(e,i,h),Atomics.add(e,r,1),n.postMessage({id:s.id,ok:!0,timedOut:!0,stoppedAtIndex:t,checkedBefore:t,mismatches:f,cpuUs:o});return}}U?.has(c)||(C&&(d.lastIndex=0),d.test(c)||f.push(t))}let E=A(m);Atomics.store(e,l,m),Atomics.store(e,p,Math.min(M,E)),Atomics.store(e,i,h),Atomics.add(e,r,1),n.postMessage({id:s.id,ok:!0,timedOut:!1,checkedBefore:m,mismatches:f,cpuUs:E})}),n.postMessage({ready:!0})}
