---
name: infralens-setup
description: Use when the user wants to open, inspect, measure or compare an engineering file (DWG, DXF, GeoTIFF, LAS, LAZ, LandXML, Shapefile, GeoPackage, File Geodatabase, IFC, HEC-RAS, PDF plan set) and the infralens_* tools are missing or failed to start, when Node.js may be missing, or when asked how to set up InfraLens.
---

If the `infralens_*` tools are available, run `infralens_status` first to check the version and
access mode, then answer the user's question. If it warns that the editor's connection is skipped, tell
the user once what that means and let them choose. If a file is refused because its folder is not in the
session, ask the user to add that folder with `/add-dir` or, in the desktop app, **+** and **Add
folder**, then try again. Do not add it or change a setting yourself. The rest of this page is for when they are missing.

Call `infralens_query` instead of writing a script for points in polygons, raster statistics per zone,
CAD hatch areas and block counts, PDF sheet lists and schedules. Give it a path alone to see its
tables; filtering and totals are part of InfraLens Pro.

Say InfraLens is not running and offer to help fix it. If the user would rather go on without it, help
another way and say the numbers did not come from InfraLens.

## Find out why

This plugin includes the server, which runs on the user's own computer.
It needs Node.js 20 or later on the PATH, or Claude cannot start the server. Check in this order.

1. **Where the session runs.** Claude Code on the user's computer, with a project folder open, is the
   route to suggest: the terminal, the editor extension or the Code tab of the Claude desktop app. Chat
   does not load the server. A Cowork task may run in the cloud, where the server may not load even with
   Node.js installed. If the user is in one of those, say so first and suggest the Code tab.
2. **Node.js.** In Claude Code on the user's computer, run `node --version`. In Cowork your commands
   may run in a separate environment, so their answer says nothing about the user's computer: ask the
   user to open a terminal, type `node --version` and tell you what it prints.
3. **Version 20 or later is there.** Ask the user to quit the app fully and open it again, because an
   app that was already open does not see a new install. If the tools are still missing in Claude Code,
   ask the user to look at `/mcp` for the message from `infralens`.

## If Node.js is missing or older than 20

Explain in one sentence that InfraLens needs Node.js, a free program from nodejs.org. Then offer two
ways and wait for the user to choose:

- They install the LTS version themselves from the [Node.js download page](https://nodejs.org/en/download).
- In Claude Code on their computer, you install the LTS version for them. First show the exact command
  and say what it changes. Run it only after a clear yes. Use the package manager they already have,
  and never add one, change its settings or work around a refusal.

Never install anything without that yes. Asking you to set up InfraLens is not itself the yes. On a
work computer the IT department may need to do it. If the user has an older Node.js, ask before
replacing it, because other programs may use it.

Afterwards ask the user to quit the app fully, open it again on the project folder and start a new
session. Then run `infralens_status`.

## Other ways to connect

Ask which app the person uses and suggest just one connection in that app.

1. In an editor with InfraLens installed, open the local project and run **InfraLens: Connect AI Agents…**
   in the Command Palette. Choose the app and confirm (one time per app; updates and settings apply live).
2. In the Claude app, finish installing the bundle that Connect opens. Without an editor, open
   the InfraLens `.mcpb` from the [releases](https://github.com/foundryeight/infralens-community/releases).
   Choose the project folder in the app. The Claude app supplies Node.js for this one.
3. In Claude Code without an editor, open the project. If the plugin is missing, run
   `/plugin marketplace add foundryeight/infralens-community` followed by
   `/plugin install infralens@foundryeight`. Start a new session.

Leave the optional Pro key blank for Free. Never ask for a key in chat. Check `infralens_status`
after setup before inspecting any files.
