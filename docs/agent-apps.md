# InfraLens in AI agent apps

InfraLens's tools work in AI agent apps without VS Code. Each app below runs the same InfraLens
0.3.6 on your computer, offline: it reads only the folder you choose, writes nothing in it and
sends your files nowhere.

Every app asks two things before InfraLens starts:

- **The terms.** Read them ([TERMS.md](../TERMS.md)) and accept them yourself, in the app's
  settings for InfraLens. InfraLens does nothing until you do, and asks again when the terms change.
  An agent must never accept them for you.
- **A licence key, optional.** The tools on InfraLens Free work without one. With
  [InfraLens Pro](https://www.foundryeight.com/infralens/pricing/?utm_source=github&utm_medium=listing&utm_campaign=infralens),
  put your key in the same settings. It is checked on your computer and never sent anywhere.

When an agent asks for a Pro tool on Free, InfraLens answers that it is part of Pro, where the key
goes in that app, and a link to the plans.

## Antigravity

Needs [Node.js](https://nodejs.org) 20 or later installed (the `node` command).

```
agy plugin install https://github.com/foundryeight/infralens-community
```

Antigravity then asks for three settings, all required:

| Setting | What to enter |
| --- | --- |
| Project folder | The full path of the folder InfraLens may read |
| Accept the InfraLens terms | `true`, after reading the terms |
| InfraLens Pro licence key | Your key, or `none` |

The plugin also adds the InfraLens QA skill.

## Gemini CLI

```
gemini extensions install https://github.com/foundryeight/infralens-community
```

InfraLens reads the workspace you start Gemini CLI in. The install asks you to accept the terms
(type `true`) and for a licence key (leave it empty for Free). Change them later with
`gemini extensions config infralens`.

## Claude Desktop and other apps that install MCP bundles

Download `infralens-0.3.6.mcpb` from the
[releases](https://github.com/foundryeight/infralens-community/releases) and open it, or add it in
Claude Desktop under Settings, Extensions. Choose your project folders, tick "I accept the InfraLens
terms" and, if you have one, add your licence key.

For Claude Code, see the plugin in the [README](../README.md#claude-code).

## Codex (and any app configured by hand)

OpenAI's app directory does not list servers that run on your computer, so InfraLens is not listed
there. Codex reads servers from its configuration file instead.

1. Get the server: `git clone https://github.com/foundryeight/infralens-community`
   (or download this repository as a ZIP). It is in `server/`. Install
   [Node.js](https://nodejs.org) 20 or later.
2. Read and accept the terms, once:

   ```
   node infralens-community/server/dist/index.cjs terms
   node infralens-community/server/dist/index.cjs terms --accept
   ```

3. Add InfraLens to `~/.codex/config.toml`, with your own paths (forward slashes also work on
   Windows):

   ```toml
   [mcp_servers.infralens]
   command = "node"
   args = ["/path/to/infralens-community/server/dist/index.cjs", "mcp", "--roots", "/path/to/your/project"]
   env = { INFRALENS_CHANNEL = "codex" }
   # With InfraLens Pro, add your key to env: INFRALENS_LICENCE = "your key"
   ```

4. Start Codex again. Update InfraLens with `git pull` in that folder; when the terms change, accept
   them again (step 2).

Any other app that runs MCP servers from a command works the same way: the command is `node`, and the
arguments are the server's path, `mcp`, `--roots` and your project folder.
