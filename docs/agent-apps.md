# InfraLens in AI agent apps

Choose one connection per app. Existing connections keep working through editor updates and pick up
new versions and setting changes live, with no reconnecting or server restart.
InfraLens 0.3.21 runs offline on your computer: it reads any local file you or your agent open,
read-only; never credential or system files; sends none of your files anywhere, and leaves your files unchanged.
With Pro, agents connected from your editor can also save results as new files in one folder: run
**InfraLens: Results Folder for AI Agents** and pick it once per project. They never change or replace a file.
Set `infralens.agentFileAccess` to `listedFoldersOnly` in your editor's user settings if you prefer
to confine tools to your workspace folders and `infralens.extraAllowedRoots`. That setting covers the
editor and the connections made from it. It does not reach the standalone app bundle or the Gemini CLI
extension, which can read any local file your agent names. Your agent can send tool
answers to its AI provider.

Installing or using InfraLens means you agree to the [terms](../TERMS.md). There is no separate
terms prompt. Installation and connection are free. The optional Pro key unlocks
[InfraLens Pro](https://www.foundryeight.com/infralens/pricing/?utm_source=github&utm_medium=listing&utm_campaign=infralens).
Enter it in the app's settings and keep it out of chat.

## From your editor

1. Install InfraLens in VS Code, Cursor, Windsurf or Antigravity. Open your local project folder.
2. Run **InfraLens: Connect AI Agents…** in the Command Palette. Choose the app and confirm (a
   one-time step per app).
3. Follow the message for that app. Run **InfraLens: Check AI Agent Connections** to check
   editor connections later.

For **Claude Code**, Connect adds a personal plugin. Start a new session and check `/mcp`.
If Claude Code also has an older InfraLens entry in its own settings, Connect removes that
older entry automatically (keeping a backup beside the file) and asks you to restart Claude
Code. If a workspace `.mcp.json` also holds an InfraLens duplicate, Connect opens it unsaved
with the change so you can review it first (a workspace file may be shared with your team).
Any custom server you set up for another purpose is left alone.

## Claude app

Choose **Claude Desktop** or **Claude Desktop (Microsoft Store)** in Connect. If the app
is missing from the list, open it once and try again. Connect opens the local installer
included with your version of InfraLens.
Without an editor, download and open
[`infralens-0.3.21.mcpb`](https://github.com/foundryeight/infralens-community/releases/download/v0.3.21/infralens-0.3.21.mcpb).
The Claude app supplies Node.js. Choose your folders, leave the key blank for Free and finish
installing in the app. Manage the bundle in the app's extension settings.

If you're switching from an older editor connection, use Connect to start the switch. Ask
Claude to list the tools, then run **InfraLens: Check AI Agent Connections** in the editor.
InfraLens removes only its own unchanged settings entry once it can confirm the new server
answered. Cancelling the installer keeps the previous connection.

If Connect reports that it used the settings file, quit the Claude app fully and reopen it.
Keep the editor and extension installed for that connection.

## Claude Code without an editor

The [InfraLens plugin](../plugins/infralens/README.md) includes the MCP server. If your editor
already connects Claude Code, you don't need the plugin: while it is installed, even turned off,
Claude Code skips the editor's connection. Uninstall the plugin to go back to it. The separate [MIT skills plugin](../plugins/infralens-skills/README.md)
provides guidance only.

If `node` is missing, install [Node.js](https://nodejs.org) 20 or later on your PATH so Claude Code can start the server.
Open your project in Claude Code and run both commands in order.

```text
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens@foundryeight
```

Start a new session. Ask Claude to run `infralens_status` and check that InfraLens can read
the current project. Leave the licence key blank for Free or add it in the plugin settings.

The plugin reads the open project and the other folders in your Claude Code session: those you add
with `/add-dir` or **+** and **Add folder** in the desktop app, and any listed in your settings or the
project's settings. When Claude Code stops reporting a folder, InfraLens stops reading it,
unless another listed folder contains it. Allowing Claude to read a single file does not add its
folder. The plugin saves no data derived from your files.

### Adding the plugin in the Claude app

The plugin is made for Claude Code. For chats in the Claude app, use the [installer above](#claude-app)
instead: Claude doesn't start a plugin's local server in a chat. We haven't confirmed that the plugin
works in Cowork.

1. In the Claude app open **Plugins** (or **Customize**, then **Plugins**). Choose **Add**, then
   **Add marketplace**, and enter `foundryeight/infralens-community` as the repository.
2. Find **InfraLens** in that marketplace and select **Add**. **InfraLens Skills** is a different
   plugin: it offers guidance only and can't read files.

**Don't see InfraLens?** Use **Check for updates** on the marketplace. If it still isn't listed, remove
the marketplace under **Add**, then **Manage marketplaces**, and add it again. Removing it also
uninstalls the plugins you added from it, so add those again too. If that doesn't help, run the two
commands above in Claude Code, or use the [installer](#claude-app), and
[tell us](https://github.com/foundryeight/infralens-community/issues/new/choose).

## Antigravity

Needs [Node.js](https://nodejs.org) 20 or later installed (the `node` command).

```
agy plugin install https://github.com/foundryeight/infralens-community
```

The plugin installs switched off. Open `/plugin` in the Antigravity command line, turn InfraLens on
and enter two settings:

| Setting | What to enter |
| --- | --- |
| Project folder | The full path of your project folder |
| InfraLens Pro licence key | Your key, or the word `none` |

InfraLens reads only inside the project folder, read-only. It refuses credential and system
files and changes nothing. What it reads goes back to your agent, and Antigravity may send it to
its AI provider (see the [privacy notice](../PRIVACY.md)). To work on another project, change the
folder in `/plugin`. Ask the agent to run `infralens_status` to check the connection.

The plugin also adds the InfraLens QA skill.

**The InfraLens view (preview).** In the Antigravity App the plugin offers an interactive map in the
side pane, and opens `.tif`, `.dxf`, `.dwg`, `.las` and `.laz` files you click in a chat if they are
inside the project folder. If InfraLens cannot tell which file you clicked, it asks. An agent can move
the open map to its answer and mark it with pins. **Back to my view** returns to where you were.

To use InfraLens without the view, turn the plugin off in `/plugin` and connect the server yourself:

1. Get the server: `git clone https://github.com/foundryeight/infralens-community`
2. Add InfraLens to `~/.gemini/config/mcp_config.json`, beside any servers already there, with your
   own paths (forward slashes also work on Windows):

   ```json
   {
     "mcpServers": {
       "infralens": {
         "command": "node",
         "args": ["/path/to/infralens-community/server/dist/index.cjs", "mcp", "--roots", "/path/to/your/project"],
         "env": { "INFRALENS_CHANNEL": "antigravity", "INFRALENS_AGENT_FILE_ACCESS": "listedFoldersOnly" }
       }
     }
   }
   ```

   Keep `listedFoldersOnly`: without it, InfraLens may read local files outside the project folder.
3. Update InfraLens with `git pull` in the cloned folder.

## Gemini CLI

```
gemini extensions install https://github.com/foundryeight/infralens-community
```

InfraLens reads the workspace you start Gemini CLI in. The install asks for a licence key (leave it
empty for Free). Change it later with `gemini extensions config infralens`.

## Codex (and any app configured by hand)

OpenAI's app directory does not list servers that run on your computer, so InfraLens is not listed
there. Codex reads servers from its configuration file instead.

1. Get the server: `git clone https://github.com/foundryeight/infralens-community`
   (or download this repository as a ZIP). It is in `server/`. Install
   [Node.js](https://nodejs.org) 20 or later.
2. Add InfraLens to `~/.codex/config.toml`, with your own paths (forward slashes also work on
   Windows):

   ```toml
   [mcp_servers.infralens]
   command = "node"
   args = ["/path/to/infralens-community/server/dist/index.cjs", "mcp", "--roots", "/path/to/your/project"]
   env = { INFRALENS_CHANNEL = "codex" }
   # With InfraLens Pro, add your key to env: INFRALENS_LICENCE = "your key"
   ```

3. Start Codex again. Update InfraLens with `git pull` in that folder; nothing else is needed.

Any other app that runs MCP servers from a command works the same way: the command is `node`, and the
arguments are the server's path, `mcp`, `--roots` and your project folder.
