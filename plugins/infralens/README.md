# InfraLens for Claude Code

Inspect drawings, terrain, LiDAR and GIS files in the current project. This plugin includes
the InfraLens MCP server. You can use it without an editor or a separate InfraLens install.

If you already use InfraLens in Claude Code through your editor, keep that connection or
disconnect it before adding the plugin. Use one server per session.

If `node` is missing, install Node.js 20 or later on your PATH so Claude Code can start the server.

Open a project folder in Claude Code and run these commands in order.

```text
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens@foundryeight
```

Start a new session and ask Claude to run `infralens_status` and check for one workspace
folder. InfraLens reads only this project, leaves its files unchanged and works offline. On
first use it puts the verified drawing runtime in its own plugin cache. Answers you ask Claude
to use can go to your AI provider.

Leave the optional licence key blank for Free. Use the plugin settings to add a Pro key.
Never paste your key into chat. Installing or using InfraLens means you agree to the
[InfraLens terms](LICENSE). See the [third-party notices](THIRD_PARTY_NOTICES.md).
The separate `infralens-skills` plugin provides guidance only.
