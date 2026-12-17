![InfraLens — terrain, LiDAR, CAD, GIS](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/infralens-banner.png)

# InfraLens by FoundryEight

**See what your engineering data actually says.** Open, inspect, query and compare engineering data
across your entire stack. Built for engineers and their AI agents. Read-only. Offline. On your
machine.

InfraLens is an extension for VS Code and editors built on it (Cursor, Windsurf, Antigravity), with
an MCP server for AI agents. It reads DWG, DXF, GeoJSON, Shapefile, KML, GeoTIFF, LAS/LAZ, File Geodatabase,
GeoPackage, GeoParquet, LandXML, IFC, HEC-RAS, PDF plan sets and more.

This is the public home of InfraLens: issues and requests, screenshots, agent skills, and the terms
and privacy notice. **The source code is not here and is not public.**

![A DWG drawing with its layers, line counts and lengths](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/7-dwg-drawing-layers.png)

![Shapefile parcels, roads and borings over a terrain, with the attribute table open](https://raw.githubusercontent.com/foundryeight/infralens-community/main/media/8-gis-shapefile-attributes.png)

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

### Claude Code

This repository is also a Claude Code plugin marketplace with InfraLens skills:

```
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens-skills@foundryeight
```

The skills teach Claude Code when to use InfraLens and how to set it up. The tools themselves come
from the extension: install it, then run **InfraLens: Connect AI Agents…** in the editor.

### Antigravity, Gemini CLI, Claude Desktop and Codex

This repository is also an Antigravity plugin and a Gemini CLI extension, and each release has an
MCP bundle for Claude Desktop. Install steps for each, and for Codex: [docs/agent-apps.md](docs/agent-apps.md).

```
agy plugin install https://github.com/foundryeight/infralens-community
gemini extensions install https://github.com/foundryeight/infralens-community
```

InfraLens Free needs no key. For the tools of InfraLens Pro, see the
[plans](https://www.foundryeight.com/infralens/pricing/?utm_source=github&utm_medium=listing&utm_campaign=infralens).

The current release is **0.3.10**: see [CHANGELOG.md](CHANGELOG.md) for what changed.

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
| [plugins/](plugins/) and [.claude-plugin/](.claude-plugin/) | The Claude Code plugin marketplace: the same skill plus a setup skill |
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
