![InfraLens — terrain, LiDAR, CAD, GIS](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/infralens-banner.png)

# InfraLens by FoundryEight

**See what your engineering data actually says.** Open, inspect, query and compare engineering data
across your entire stack. Built for engineers and their AI agents. Read-only. Offline. On your
machine.

InfraLens is an extension for VS Code and editors built on it (Cursor, Windsurf, Antigravity), with
an MCP server for AI agents. It reads GeoJSON, Shapefile, KML, DWG, DXF, GeoTIFF, LAS/LAZ, File Geodatabase,
GeoPackage, GeoParquet, LandXML, IFC, HEC-RAS, PDF plan sets and more. InfraLens reads any local file
you or your agent open, read-only; never credential or system files; sends none of your files anywhere.
With Pro, agents can also save results as new files in one folder you pick; they never change or replace a file.
What it reads goes to the AI agent you connect, which may send it to its AI provider.

This is the public home of InfraLens: issues and requests, screenshots, agent skills, and the terms
and privacy notice. **The source code is not here and is not public.**

## Open these files

- **GeoJSON, Shapefile, KML/KMZ and GeoPackage** — an offline GeoJSON viewer, Shapefile viewer and KML viewer showing map layers, geometry and attribute tables.
- **DWG and DXF** — a CAD and DXF viewer with layers, line counts and lengths, over terrain, without AutoCAD.
- **GeoTIFF and DEMs** — elevation colours, hillshade, labelled contours and the elevation under the cursor, with an optional `"raster-formats"` preview for world files, `.prj` and `.aux.xml` sidecars, Esri `.asc` and `.bil`/`.bip`/`.bsq`/`.flt` grids, SRTM `.hgt` tiles, local terrain and 8-bit colour `.vrt` mosaics, and placed JPEG or PNG images.
- **LiDAR (LAS, LAZ, COPC)** — millions of points in 2D and 3D, coloured by class, elevation, intensity or RGB.
- **LandXML, File Geodatabase (`.gdb`), IFC, HEC-RAS and PDF plan sets** — compare surfaces in cross-sections, browse `.gdb` layers, inspect IFC properties, play back water levels or connect AI agents over **MCP**.

![Shapefile parcels, roads and borings over a terrain, with the attribute table open](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/8-gis-shapefile-attributes.png)

![A DWG drawing with its layers, line counts and lengths](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/7-dwg-drawing-layers.png)

![A GeoTIFF terrain with elevation colours, contours and the elevation under the cursor](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/9-geotiff-dem-contours.png)

![An AI agent asks InfraLens over MCP for a cut and fill volume and a snapshot](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/10-agent-mcp-volume-snapshot.png)

![Three million LiDAR points over a terrain, in 3D with eye-dome lighting](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/5-lidar-3-million-points.png)

![Terrain, a LandXML embankment design, LiDAR returns and a HEC-RAS water surface in one section](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/6-hecras-design-lidar-section.png)

![Orbit around the sample terrain and LiDAR](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/orbit.gif)

## Get it

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=foundryeight.infralens)
- [Open VSX](https://open-vsx.org/extension/foundryeight/infralens), for Cursor, Windsurf and Antigravity
- In the editor: Extensions, search **InfraLens**.
- Guides, docs and pricing: [foundryeight.com/infralens](https://www.foundryeight.com/infralens/?utm_source=github&utm_medium=listing&utm_campaign=infralens)

### Connect an AI agent

Use one InfraLens connection per app. If yours already works, keep it: running servers pick up
editor updates and setting changes live, with no reconnecting or restart. Installation and connection
are free. Leave the optional Pro key blank for Free.

**From your editor** — Open a local project folder and run **InfraLens: Connect AI Agents…**
in the Command Palette. Choose your app and confirm. For Claude Code,
start a new session once after first connecting. For the Claude app, finish installing in the app.

**Claude app without an editor** — Download and open
[`infralens-0.3.18.mcpb`](https://github.com/foundryeight/infralens-community/releases/download/v0.3.18/infralens-0.3.18.mcpb).
Choose your project folder in the app and finish the installation.

### Claude Code

**Without an editor**, open your project in Claude Code and run these commands in order.
The plugin includes the MCP server. It needs Node.js 20 or later on your PATH.

```text
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens@foundryeight
```

Start a new session and ask Claude to run `infralens_status` to check the project folder.
The separate [InfraLens Skills](plugins/infralens-skills/README.md) plugin offers guidance only.

Adding it from the Claude app's **Plugins** page instead, or don't see **InfraLens** there? See
[adding the plugin in the Claude app](docs/agent-apps.md#adding-the-plugin-in-the-claude-app).

### Antigravity, Gemini CLI and Codex

For help switching connections or setting up other apps, see the
[agent setup guide](docs/agent-apps.md). You can also install directly in Antigravity or Gemini CLI.
Both need [Node.js](https://nodejs.org) 20 or later installed first.

```
agy plugin install https://github.com/foundryeight/infralens-community
gemini extensions install https://github.com/foundryeight/infralens-community
```

InfraLens Free needs no key. For the tools of InfraLens Pro, see the
[plans](https://www.foundryeight.com/infralens/pricing/?utm_source=github&utm_medium=listing&utm_campaign=infralens).

The current release is **0.3.18**: see [CHANGELOG.md](CHANGELOG.md) for what changed.

InfraLens is a free preview. Results are preliminary QA estimates: not sealed engineering data, not
for bidding or construction.

Free use of Pro in preview builds ends at the paid launch. Each preview build carries an end date (this one: 2027-03-31); after it, that build's Pro features ask for a licence and the viewer stays free. Until 1.0, updating to a newer preview build keeps Pro open.

## Report a problem or ask for something

[Open an issue](https://github.com/foundryeight/infralens-community/issues/new/choose): a bug, a
feature, or a file format you need.

**Issues here are public.** Never post project files, client or project names, real coordinates,
file paths, drawings, screenshots of real data, logs, connection details or licence keys. Reproduce
the problem with **InfraLens: Open Sample Site** or a small made-up file, and attach the report from
**InfraLens: Run Diagnostics** only after you have read it.

Security problems: see [SECURITY.md](SECURITY.md). Do not open a public issue for them.

## What's here

| Path | What it is |
| --- | --- |
| [LICENSE](LICENSE) | What each part of this repository is licensed under: the InfraLens terms, but for the MIT skills. This repository is not open source |
| [TERMS.md](TERMS.md) | The InfraLens Interim Preview Terms (the licence InfraLens ships; installing or using it is agreeing) |
| [PRIVACY.md](PRIVACY.md) | What InfraLens does and does not do with your data |
| [SUPPORT.md](SUPPORT.md) | How to get help |
| [CHANGELOG.md](CHANGELOG.md) | What changed in recent releases |
| [skills/](skills/) | Agent skill for QA with InfraLens (Claude Code and other agents that read SKILL.md) |
| [plugins/](plugins/) and [.claude-plugin/](.claude-plugin/) | The Claude Code marketplace with [InfraLens and its server](plugins/infralens/README.md) under the InfraLens terms and a separate MIT skills plugin |
| [agent-rules/](agent-rules/) | Short rules file for agents that read rules (Windsurf, Cursor, Gemini CLI) |
| [docs/](docs/) | Setting up InfraLens in AI agent apps |
| [server/](server/), [plugin.json](plugin.json), [mcp_config.json](mcp_config.json), [gemini-extension.json](gemini-extension.json) | The InfraLens server for agent apps (compiled, not source; under the InfraLens terms in server/LICENSE) and what Antigravity and Gemini CLI read to run it |
| [media/](media/) | Screenshots of synthetic data, and of the public sample drawing of ACadSharp (MIT) |

## More pictures

![Cut and fill between existing and proposed surfaces](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/2-cut-fill.png)

![Drawing and labelled contours on the terrain](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/1-terrain-contours-drawing.png)

![Section through the two surfaces](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/3-cross-section.png)

![LiDAR points above terrain in 3D](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/4-3d-terrain-lidar.png)

Every picture here is of synthetic data that InfraLens's own scripts generate, or of the public
sample drawing of the ACadSharp project (MIT licence). No real project is shown.

InfraLens is not affiliated with, sponsored or endorsed by the owners of the file formats or software
it reads. "InfraLens" and "FoundryEight" are trademarks of Foundry Eight LLC.
