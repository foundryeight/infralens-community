---
name: infralens-setup
description: Use when the user wants to open, inspect, measure or compare an engineering file (DWG, DXF, GeoTIFF, LAS, LAZ, COPC, LandXML, Shapefile, GeoPackage, File Geodatabase, HEC-RAS, PDF plan set) and the infralens_* tools are not available, or asks how to install or connect InfraLens.
---

# Set up InfraLens

This MIT plugin carries skills only. InfraLens runs a local MCP server to read engineering
files offline. Use one InfraLens connection per app.

## 1. Check whether InfraLens is already connected

Look for tools named `infralens_status`, `infralens_describe` or `infralens_project_map`.

- If they are there, call `infralens_status` and carry on with the infralens-qa skill.
- If they are not, say InfraLens is not connected and offer the steps below. If the user would rather
  go on without it, help another way and say the numbers did not come from InfraLens.

## 2. Offer the route for the user's app

1. **Editor** — Install InfraLens by Foundry Eight in VS Code, Cursor, Windsurf or Antigravity.
   Open the local project folder. Run **InfraLens: Connect AI Agents…** in the Command Palette,
   choose the app and confirm (one time per app; updates and settings apply live). For Claude Code,
   start a new session and check `/mcp`. If a duplicate is reported, check its origin with the user
   before removing anything.
2. **Claude app** — Finish installing the local bundle that Connect opens. Without an editor,
   open the InfraLens `.mcpb` from the [releases](https://github.com/foundryeight/infralens-community/releases).
   Choose the folders in the app. If Connect reports it used the settings file, restart the app.
3. **Claude Code without an editor** — Open the project and install the plugin that includes the server.
   If `node` is missing, install Node.js 20 or later on your PATH so Claude Code can start the server.
   Run `/plugin marketplace add foundryeight/infralens-community` followed by
   `/plugin install infralens@foundryeight`. Start a new session.

Leave the optional Pro key blank for Free. Never ask for a key in chat.
Installing or using InfraLens means agreeing to the [terms](https://github.com/foundryeight/infralens-community/blob/main/TERMS.md).

## 3. Check access first

Run `infralens_status` to check the running version and access mode before inspecting files. By
default InfraLens reads any local file you or your agent open, read-only, and refuses credential
and system files (the standalone Claude Code marketplace plugin confines reads to the current
project folder). Call `infralens_project_map` on the folder, then `infralens_describe` on the file
the user named. Quote every volume with its "preliminary QA estimate" label, and say what a tool
reports as not drawn, not compared or thinned.

[Help and issues](https://github.com/foundryeight/infralens-community)
