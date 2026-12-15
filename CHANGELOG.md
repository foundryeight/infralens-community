# InfraLens changelog

What changed in the last 4 releases. Every release's notes are also on the extension's
Changelog tab in the editor and on the Marketplace. InfraLens gives preliminary QA estimates and
certifies nothing.

## 0.3.6

- Use InfraLens from Claude Desktop, Antigravity, Gemini CLI, Codex and Claude Code without VS
  Code: a standalone MCP bundle and app plugins, released with every version.
- Connected AI agents keep working after an update: no need to run Connect AI Agents again, and no
  restart after accepting the terms. The terms are asked again only if they change materially.
- Navisworks, DGN and zipped IFC files say what to export when opened.
- Team licence keys show your seat, or that a key is shared by the team.
- Faster cut/fill volumes, and large GeoTIFFs open faster.
- IFC models draw more shapes, and IFC files up to 128 MiB open.
- DWG files up to 256 MB open directly.
- Opening a large shapefile, GeoJSON or other vector file no longer holds up the editor.
- InfraLens may ask once, after real use, whether you would rate it. It sends nothing, and a
  setting turns it off.

## 0.3.5

- PDF, CSV, XML, OBJ, NetCDF, INP and SLD files open in your editor's own viewer again; choose
  Open in InfraLens or Open With for plan sets, survey tables, LandXML, meshes and grids. Other
  engineering formats still open in InfraLens.
- A snapshot of a large GeoTIFF without overviews answers in seconds instead of waiting for its
  zoomed-out levels.
- Large polygon shapefiles and Excel workbooks with hundreds of thousands of rows open without
  freezing or failing.
- HEC-RAS results in US units on a metric map are no longer taken as metres; volumes and cut/fill
  refuse depth and velocity surfaces everywhere; closed alignments include their last segment.
- Safer path handling and diagnostics, and AI agent connections on Windows drives in any case.

## 0.3.4

- New licence: the InfraLens Interim Preview Terms. Free use of the preview at home or at work.
  InfraLens asks you to accept them once after updating.
- Report problems and request features at the public InfraLens community repository. The
  support, privacy and security links and the screenshots work again.
- Pro's planned price is shown in See Plans. Nothing is sold during the preview.
- More reliable reading of depth surfaces, cut-short LandXML and LAS files, ZIP archives and PDF
  plan comparisons. Reopen as Text works for every text format InfraLens opens.
- File search lists fewer false matches.

## 0.3.3

- First public preview: open, inspect, query and compare CAD, GIS, terrain, LiDAR, hydraulic and
  plan-set files in your editor, offline, with 25 tools for AI agents.
