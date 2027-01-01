# InfraLens changelog

What changed in the last 5 releases. Every release's notes are also on the extension's
Changelog tab in the editor and on the Marketplace. InfraLens gives preliminary QA estimates and
certifies nothing.

## 0.3.24

- Check again: answers from an AI agent working with more than one folder. When two folders held files of the
  same name, or after a folder was removed, earlier versions could answer from the wrong file without saying
  so. Every file name InfraLens gives an agent now opens that same file again.
- Check again: sloped HEC-RAS water surfaces beside levees that run along cell edges. Earlier versions could
  blend across them. Velocities now say ft/s or m/s, or that the model doesn't declare a unit.
- Check again: units on Excel or PDF table columns with no header. The 13th one, shown as Column M, was read
  as metres. The numbers were right; the label wasn't.
- Check again: comparisons of two drawings where a block's elevation changed into a Z scale of the same value.
  They could call it unchanged. One case is still missed: a block array whose spacing changes.
- PDF plan sets: labels with a white background no longer get a box and a slash drawn through them. InfraLens
  says how many white shapes it left out.
- HEC-RAS answers now say why heights have no unit, for example results in feet on a map in metres. Earlier
  versions left the unit out without saying so.
- `infralens residuals --tolerance` now refuses files that don't state their coordinate system or height unit,
  and says what to add. Before, it assumed they matched.
- Check a point cloud scan against a GeoTIFF or LandXML design: how much is within, above and below your
  limits, the worst areas, and a difference map (Pro).
- Measure each stockpile from one survey and its outline, and balance cut and fill by named zone (Pro).
- Measure the true sloped area of polygons and hatches on a surface, beside the flat area (Pro).
- Compare the ponding of a design with existing ground at full detail, up to 200 million cells (Pro). Ponding
  pictures of very large surfaces now give full-detail numbers too, and take longer.
- Color parcels, lines and points in a map picture by category, number range or your own rules, with a legend
  that counts every group (Pro).
- The new measurements work through an agent or the command line. Every quantity is a preliminary QA estimate.
- Faster, with the same results: opening large DXF drawings, PDF plan sets, HEC-RAS plans, LandXML files, Esri
  file geodatabases and JPEG 2000 images, drawings with very large block arrays, and large drawings in chat.
- Comparing two files with different names, such as `parcels_v1.shp` and `parcels_v2.shp`, now shows only
  what really changed.

## 0.3.21

- Check again: IFC takeoffs, HEC-RAS comparisons of two plans, and sloped HEC-RAS water surfaces made with
  0.3.20 or earlier. IFC totals could count openings, storeys, or an assembly as well as its parts, and miss
  standard walls. A plan in feet could be compared with one in metres, and water could show across a dry levee.
- Check again: anything measured from a file whose coordinate system is in millimetres, centimetres or
  kilometres (read as metres), or that calls its unit "Survey Foot" (read as the international foot).
- Check again: ponding, flow paths and catchments on rasters whose cells aren't square. Earlier versions
  could report too little water or miss narrow hollows. InfraLens now uses the
  raster's own cells.
- Check again: areas of hatches with an island touching the outline, of some geodatabase polygons with
  holes, and inside outlines of more than 400,000 points. Also values from NetCDF or HDF5 grids that store
  unsigned numbers or have empty blocks, and tables matched on ids of 17 digits or more.
- GeoTIFFs with a mask file, or a no-data value, scale or offset in an `.aux.xml` beside them, are now
  measured and drawn as those files say, so their heights and volumes can change. InfraLens names the file
  it used.
- Ask an agent for a pad's cut and fill with its side slopes down or up to the ground (Pro). If a slope
  doesn't reach the ground, InfraLens says so. It is a preliminary QA estimate, like every volume.
- Get cut and fill for a box or outline inside a very large classified scan, which was refused before (Pro).
- Intersect, erase or union two polygon layers on the same projected grid, such as parcels and wetlands,
  keeping the attributes of both. Also make grids of height above ground and point counts from a point
  cloud. Both through an agent or the command line (Pro).
- Comparing two PDF plan sets draws a labelled box where a picture was added, removed, moved or changed,
  and says when one couldn't be compared (Pro).
- Faster, with the same results: the first picture of a large GeoTIFF while its overviews are being
  built, opening an unchanged large DXF again, comparing two large drawings, mosaics of many tiles, and
  questions about a small area of a large raster or point cloud.
- Table questions read numbers such as 3,923, $1,200.50 and 12% in CSV, Excel and PDF tables, and skip
  titles above the table when the header is clear. Questions about very large CSV files take longer.
- One bad record no longer stops a whole KML, KMZ, GPX or WKT file from opening. InfraLens reads the rest
  and says what it skipped. GeoParquet 2.0 files open too.
- Elevation pictures say when the ground goes past the colour scale, and a small raised pad shows its real
  heights.
- Fixed a rare crash when a compressed file was closed while it was still being read.
- Preview, in the chat viewer: an agent can move the open map to its answer and mark it with pins.
  **Back to my view** takes you back.

## 0.3.20

- Look again at very large drawings, and drawings with about 50 or more kinds of block: in VS Code and
  other editors, some of their lines could be missing without a warning. They are now shown whole.
- Check again: heights from NetCDF grids with several no-data values or a valid range, from GeoTIFFs that
  carry a map scale tag, from LandXML whose units and coordinate system disagree, and from ASCII grids
  with wrapped rows. Earlier versions could read these wrongly. Drawing comparisons also no longer report
  moved shapes as added and removed.
- InfraLens now warns about things it doesn't apply: a separate mask file, or no-data, scale and offset
  settings, beside a GeoTIFF. The heights are still read as stored.
- Ponding on a grid whose cells aren't square can understate ponds. InfraLens now says so and suggests a
  cell size to ask for.
- A partly damaged or cut-short GeoTIFF opens with gaps instead of failing. InfraLens says how much is
  missing and where, and measurements leave it out. Some damage can't be detected.
- Very large drawings (over 2 million line segments) show every line in the editor's 3D view, also on a
  surface. If your computer can't keep up, some lines are hidden while you move, hatching first.
  InfraLens says how many, and they come back when you stop.
- Drawings still open in 2D. When a DXF or DWG has real heights, InfraLens says so and offers
  **View in 3D**.
- Ask an agent for the cut and fill of a flat or sloped pad from just an outline and an elevation, or for
  the elevation that balances cut and fill (Pro). It is a preliminary QA estimate, like every volume.
- Ask an agent for the exact median or any percentile of very large rasters, whole or by zone (Pro).
- Large GeoTIFFs, profiles, and questions about a large LAS or LAZ point cloud you have already opened
  are faster, with the same answers.
- Damaged or hostile files are handled more safely, and long contour lines can be saved to a GeoPackage.

## 0.3.18

- Large GeoTIFFs that store 64-bit values and have no overviews (about 34 to 64 million cells) open
  again. They were refused with a message about a 256 MiB window. Large 16-bit colour images also draw
  when zoomed out.
- Ponding and flow paths over whole large surfaces are worked out faster, with the same answers.
- The guide for agent apps says how to add the plugin in the Claude app, and what to do if InfraLens
  isn't listed.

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
