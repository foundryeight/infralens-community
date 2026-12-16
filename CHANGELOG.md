# InfraLens changelog

What changed in the last 5 releases. Every release's notes are also on the extension's
Changelog tab in the editor and on the Marketplace. InfraLens gives preliminary QA estimates and
certifies nothing.

## 0.3.8

- Nothing asks you to accept terms any more: installing or using InfraLens is agreeing. The
  terms are one click away under Licence Terms in the Start view.
- AI agents in VS Code Chat find InfraLens's tools at once, with no setup and no server to start
  by hand. A setting turns this off.
- Connect AI Agents is one short screen, and ends with one line saying which apps to restart.
  The connection status is a short list of the apps you have.
- HEC-RAS snapshots draw the result you ask for (for example maximum depth).
- Cut/fill volumes are no longer inflated when the two rasters' overviews were built differently.
- LZW-compressed TIFFs with one row per strip open; dense dissolved shapefiles open in seconds.
- Civil 3D .mms and other held formats say what to export.
- Point-cloud noise no longer hides the ground in snapshots; larger KML and KMZ files open.

## 0.3.7

- Free use of Pro in preview builds ends at the paid launch. Each preview build shows its end
  date (this one: 2027-03-31) in the status bar tooltip and See Plans; after it, the viewer stays
  free and updating to a newer preview build keeps Pro open until 1.0.
- Previews you can switch on: ArcGIS Pro layer, map and layout files list their layers and draw
  local data with saved styles (`arcgis-docs`), and JPEG 2000 images list their size, bands, tiles
  and resolution levels (`jpeg2000`).
- A point cloud index interrupted by a full disk or a crash is rebuilt instead of used.
- Stricter limits on damaged or hostile GeoJSON, HEC-RAS (HDF5) and MCP requests, and database
  passwords go only over verified TLS.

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
