# InfraLens changelog

What changed in the last 5 releases. Every release's notes are also on the extension's
Changelog tab in the editor and on the Marketplace. InfraLens gives preliminary QA estimates and
certifies nothing.

## 0.3.10

- Very large images without overviews (such as drone orthomosaics) now show at once: first their
  outline, then the whole image from a quick preview, sharpening as InfraLens builds overviews
  in the background on every core. They are kept in InfraLens's cache, never in your file, so
  the next open is instant. If they are large, you are asked once the preview is on screen.
- Panning a large stripped TIFF at full detail is several times faster.
- A DXF drawing is no longer sometimes left open after it is read, which could stop other
  programs from saving over it.
- The terms now say plainly that the agent tools are on in a trusted workspace, and how to turn
  them off.

## 0.3.9

- Large LAS point clouds index several times faster: a 50-million-point file now builds its
  index in about 5 seconds on a 4-core test machine (about 20 seconds in 0.3.8).
- Previews you can switch on: ArcGIS Pro projects (.aprx) list their maps and open one, saved
  raster styles and label classes are shown, and packages say what to export instead
  (`arcgis-docs`); small JPEG 2000 images can be viewed as an image or terrain with their
  embedded map grid (`jpeg2000`); point clouds list what their headers declare (`pointcloud`).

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
