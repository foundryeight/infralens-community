---
name: infralens-setup
description: Set up or check the offline InfraLens tools when a user wants to inspect project files.
---

Ask which app the person uses and suggest just one connection in that app.
If the tools are already available, run `infralens_status` first to check the version and access mode.

1. In an editor with InfraLens installed, open the local project and run **InfraLens: Connect AI Agents…**
   in the Command Palette. Choose the app and confirm (one time per app; updates and settings apply live).
2. In the Claude app, finish installing the bundle that Connect opens. Without an editor, open
   the InfraLens `.mcpb` from the [releases](https://github.com/foundryeight/infralens-community/releases).
   Choose the project folder in the app.
3. In Claude Code without an editor, open the project. This plugin includes the server.
   If `node` is missing, install Node.js 20 or later on your PATH so Claude Code can start the server.
   If the plugin is missing, run `/plugin marketplace add foundryeight/infralens-community`
   followed by `/plugin install infralens@foundryeight`. Start a new session.

Leave the optional Pro key blank for Free. Never ask for a key in chat. Check `infralens_status`
after setup before inspecting any files.
