# InfraLens for Claude

Ask Claude about the engineering files already in your project folder: DWG and DXF drawings,
terrain (GeoTIFF, LandXML), LiDAR (LAS, LAZ, COPC), GIS layers (Shapefile, GeoJSON, KML,
GeoPackage, File Geodatabase), IFC models, HEC-RAS results and PDF plan sets. InfraLens measures
the files on your computer and gives Claude the numbers. There is nothing to upload and no account
to create. Your files are opened read-only and never changed.

## Try it

- "What is in this folder? List the drawings, surfaces and point clouds with their units and coordinate systems."
- "Compare the existing and proposed surfaces and give me the cut and fill volumes, with a picture."
- "Which sheets changed between these two PDF plan sets?"
- "List the layers in this DWG with line counts and total lengths."
- "Do these files share the same coordinate system and units? Flag anything that doesn't line up."

Volumes and other results are preliminary QA estimates, not sealed engineering data and not for
bidding or construction.

## Install

Open a project folder in Claude Code and run these commands in order.

```text
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens@foundryeight
```

Claude Code needs Node.js 20 or later on your PATH to start the server. You can get it from
[nodejs.org](https://nodejs.org/en/download). If the InfraLens tools don't appear, ask Claude to
"set up InfraLens". It checks for Node.js and helps you install it, and it installs nothing without
your OK.

Start a new session and ask Claude to run `infralens_status`, which names the folders it can read.

## Files in other folders

In Claude Code, InfraLens reads the folders of your session, not only the project. To let it read
another one, add it for Claude: run `/add-dir` with the folder, or in the Claude desktop app's Code
tab click **+** and **Add folder**. There is nothing to set in InfraLens and no restart. Allowing
Claude to read a single file does not add its folder. InfraLens does not take your whole home folder
or a whole disk: add a folder inside it.

If your editor already connects InfraLens to Claude Code, you don't need this plugin. Claude Code uses
one of the two: while the plugin is installed, it skips your editor's connection, with that
connection's folders and cache. `infralens_status` says so. To go back to the editor's connection, run
`claude plugin uninstall infralens@foundryeight` in a terminal and start a new session. If you
installed it for one project, add `--scope project` or `--scope local` and run it in that folder.
Turning the plugin off is not enough. The separate `infralens-skills` plugin provides guidance only.

## Free and Pro

InfraLens is a free preview: every tool is open without a key until 2027-03-31, and newer
preview builds may move that date. After that, volumes, the detail of plan set changes, and drawing
counts and lengths need Pro. Leave the optional licence key blank during the preview.
Never paste your key into chat. See the
[plans](https://www.foundryeight.com/infralens/pricing/?utm_source=github&utm_medium=listing&utm_campaign=infralens).

## What the plugin runs

The plugin starts one local program with Node.js: `start.cjs`, which sets a few options and loads
the InfraLens MCP server in `dist/`. The server is compiled; its source is not published. In
Claude Code it reads the open project and the other folders in your session: those you add, and any
listed in your settings or the project's settings. When Claude Code stops reporting a folder,
InfraLens stops reading it, unless another listed folder contains it. Elsewhere it reads only the
open project. Credential, browser, agent and system files stay blocked. Rules you set for Claude's
own Read tool do not apply to InfraLens. It writes nothing into your folders and makes no network
request. On first use it puts the verified drawing runtime in its own plugin cache. It has no hooks and installs no
packages.

## Privacy policy

This server collects nothing, sends nothing to us and saves no data derived from
your files. What it answers
goes to Claude, so Anthropic's terms cover it from there. Read the full
[InfraLens privacy notice](https://github.com/foundryeight/infralens-community/blob/main/PRIVACY.md).
Questions: see [support](https://github.com/foundryeight/infralens-community/blob/main/SUPPORT.md).

## Terms

Installing or using InfraLens means you agree to the [InfraLens terms](LICENSE). See the
[third-party notices](THIRD_PARTY_NOTICES.md).
