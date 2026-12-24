# InfraLens changelog

What changed in the last 5 releases. Every release's notes are also on the extension's
Changelog tab in the editor and on the Marketplace. InfraLens gives preliminary QA estimates and
certifies nothing.

## 0.3.17

- Measure again: lengths and areas from DWG drawings with tilted circles, arcs, text or blocks. Earlier
  versions drew these in the wrong place and counted them. They are now left out, and InfraLens says
  how many.
- Measure again: a volume inside a box, a clip to a box, or ponds in a box or in the map view, if your
  surface has cells of 0.1 or smaller, or 1 ft cells stored in metres (0.3048). A strip one cell wide
  at the edge could be counted or left out by mistake. Volumes of whole surfaces were right.
- Run cut and fill and slope rules again on surfaces with such small cells. They now check the last row
  and column too.
- Ponding works on very detailed surfaces, such as drone surveys with cells of a few centimetres. It
  could stop with an error, or in rare cases draw an island as a pond.
- Terrain can be made from point clouds at small cell sizes that were sometimes refused.
- 3D polylines that face straight down in DXF files are no longer mirrored, and a map of a drawing
  saved in 3D opens in 3D again.
- Ponding, contours, surface checks, and volumes over many regions or detailed boundaries are worked
  out faster, with the same answers.
- Pick a results folder once per project, and connected agents can save new files there without a
  restart (Pro). They never change or replace a file.
- Agents see how many hatches, blocks and dimensions each drawing layer has.
- The Claude Code plugin reads folders you add with `/add-dir` or **Add folder**. Before, it read only
  the open project.
- Links to open a file in InfraLens now open the editor you are using, or say which app they open.
- Preview, in the Antigravity App: an interactive map in the side pane, and `.tif`, `.dxf`, `.dwg`,
  `.las` and `.laz` files you click in a chat open in InfraLens. On in the Antigravity plugin; in the
  editor, add `chat-viewer` to `infralens.previewFeatures`.
- Preview, in the chat viewer: large drawings show every line in 3D. If drawing gets slow, the smallest
  lines are hidden while you move, InfraLens says how many, and they come back when you stop.

## 0.3.13

- Cut and fill between simple surfaces of a few triangles is now accurate without choosing a cell
  size. Earlier versions could be off by 20 % or more. InfraLens also says when a cell size you
  choose is coarse for the shape.
- Large GeoTIFFs, raster statistics and drawings with many curves or hatches open and answer faster.
  If something looks wrong, add `core-wasm-off` to the `infralens.previewFeatures` setting to go
  back, and tell us.
- Snapshots can show two to four maps side by side, with the same extent and matching colours.
- Raster clips and differences are saved at full size, up to 4 GB.
- Compare two revisions of a table row by row, even between formats such as CSV and Parquet.
- Check a GeoTIFF terrain for holes, steps and spikes, and a LandXML design for possible file
  problems before you transfer it.
- Agents can read block attributes from DWG and DXF drawings, and sample up to 200,000 points at once.
- Ponding works on a large terrain's own cells. Give a coarser cell size for a quicker answer.
- PDF sheet numbers are read from their title block labels, and changed pictures are reported.
- A damaged hatch in a DXF no longer freezes InfraLens, and very dense drawings no longer go blank
  in the in-chat 3D view.
- Other programs can save over a raster while it is open in InfraLens.
- Very large unsigned whole numbers in Parquet tables no longer show as negative.
- The Claude Code plugin explains what to do when Node.js is missing, and installs nothing without a
  yes.
- InfraLens now counts updates as well as installs. Once for each new version, and only while your
  editor's telemetry is on, it sends its version, whether it was a new install or an update, and the
  kind of editor. Never your files, paths or names. Turn it off with the `infralens.countInstall`
  setting. Windows opened at the same moment may each send it. The privacy notice is updated to match.

## 0.3.12

- Open large text point files (.xyz, .txt, .csv) as point clouds, and 2D arrays and points from
  NumPy .npz archives. A LAS dataset (.lasd) offers to open the LAS/LAZ files beside it.
- The 3D switch appears for every layer that can be seen in 3D, and orthophotos drape over the
  terrain.
- Point clouds: show, hide or isolate synthetic, key-point, withheld and overlap points, and colour
  or filter by return number.
- Agents can query LAS, LAZ and COPC files as tables, count points per class, sample many points or
  describe several files in one call, and use CASE and FILTER in queries.
- Large DWG and DXF drawings get a memory budget sized to your machine, and say what they left out.
- ECW files report their placement from a world file beside them.
- Files InfraLens opens show its icon in the Explorer, where your icon theme has none of its own.
- Contours, drainage and ponding run faster, and the in-chat viewer sizes itself better.
- The listing now names GeoJSON, Shapefile, KML and point clouds in its title.

## 0.3.11

- InfraLens reads any file you open, and any local file your agent asks for, with no list of
  allowed folders to keep up. It stays read-only and local, and it never reads credential,
  browser-profile or system files.
- Settings and updates reach your connected agents at once: no running Connect again, no
  restarting the server in your agent app.
- "Ask before writing" now always uses your own setting, and says which limit it used when it asks.
- The editor and your agents share one cache for the same file, however its path is spelled.
- IFC models answer quantity takeoffs in one call, and PDF plan sets can be queried as sheets, text
  and schedules.
- Large LiDAR clouds and COPC files open faster and use less memory; large smooth polygons fill
  in milliseconds.
- DWGs reopen from the cache after a restart, and the viewer gains right-click menus and zoom to layer.
- Claude Code users can install InfraLens, server included, as one plugin, and it is listed once.
- DXF, GeoJSON and KML links from an agent chat open in the InfraLens viewer instead of as text.
- Large DXF drawings can no longer use unbounded memory; anything left out is reported.
- InfraLens now counts installs: once per install, and only while your editor's telemetry is on, it
  sends one anonymous request with its version and the kind of editor. Never your files, paths or
  names. Turn it off with the `infralens.countInstall` setting.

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
