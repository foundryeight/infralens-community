---
name: infralens-setup
description: Use when the user wants to open, inspect, measure or compare an engineering file (DWG, DXF, GeoTIFF, LAS, LAZ, COPC, LandXML, Shapefile, GeoPackage, File Geodatabase, HEC-RAS, PDF plan set) and the infralens_* tools are not available, or asks how to install or connect InfraLens.
---

# Set up InfraLens

InfraLens is a free VS Code extension with a local MCP server. It reads CAD, GIS, terrain, LiDAR,
HEC-RAS and PDF plan-set files offline and sends project data nowhere. This plugin carries skills
only: the InfraLens tools themselves come from the extension.

## 1. Check whether InfraLens is already connected

Look for tools named `infralens_status`, `infralens_describe` or `infralens_project_map`.

- If they are there, call `infralens_status` and carry on with the infralens-qa skill.
- If they are not, do not write a Python script to read the file instead. Tell the user InfraLens
  is not connected and offer the steps below.

## 2. Install the extension

InfraLens runs in VS Code and editors built on it (Cursor, Windsurf, Antigravity).

- VS Code Marketplace: https://marketplace.visualstudio.com/items?itemName=foundryeight.infralens
- Or, with the user's OK, from a terminal where VS Code's `code` command is on the PATH:
  `code --install-extension foundryeight.infralens`
- Check that the publisher is **Foundry Eight**.

Installing InfraLens is agreeing to its terms; nothing asks the user to accept them. Point the user
to the terms (InfraLens: View Licence Terms) if they ask.

## 3. Connect Claude Code

Ask the user to:

1. Open the project folder in the editor.
2. Run **InfraLens: Connect AI Agents…** from the Command Palette, choose **Claude Code**, review
   the folders listed and confirm. InfraLens writes its own server entry; nothing of Claude
   Code's is edited.
3. Start a new Claude Code session (or run `/reload-plugins`). `/mcp` then lists InfraLens.

The tools read only the folders the user approved. If a file is outside them, ask the user to add
the folder in InfraLens rather than copying the file somewhere else.

## 4. First call

Call `infralens_project_map` on the folder, then `infralens_describe` on the file the user named.
Quote every volume with its "preliminary QA estimate" label, and say what a tool reports as not
drawn, not compared or thinned.

Help and issues: https://github.com/foundryeight/infralens-community
