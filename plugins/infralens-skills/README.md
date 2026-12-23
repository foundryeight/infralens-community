# InfraLens Skills for Claude

Two skills that show Claude how to work with engineering files through InfraLens: DWG and DXF
drawings, terrain, LiDAR, GIS layers, IFC models, HEC-RAS results and PDF plan sets.

- **infralens-qa** helps Claude inspect, measure and compare those files, and label every volume as
  a preliminary QA estimate.
- **infralens-setup** helps you connect InfraLens through an editor, the Claude app or Claude Code.

**New to InfraLens?** In Claude Code, install the `infralens` plugin instead. It includes the tools:

```
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens@foundryeight
```

**This plugin carries skills only.** The skills need InfraLens itself, which reads the files on your
computer and installs separately. See the
[setup guide](https://github.com/foundryeight/infralens-community/blob/main/docs/agent-apps.md),
which covers the editor extension and the standalone options. If you already have a working
InfraLens connection, keep it. Choose one connection per app.

## Try it

With InfraLens connected, ask Claude:

- "What is in this folder? List the drawings, surfaces and point clouds with their units and coordinate systems."
- "Compare the existing and proposed surfaces and give me the cut and fill volumes, with a picture."
- "Which sheets changed between these two PDF plan sets?"

Without it, ask "Help me set up InfraLens."

Volumes and other results are preliminary QA estimates, not sealed engineering data and not for
bidding or construction.

## Install in Claude Code

```
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens-skills@foundryeight
```

## Free and Pro

The skills are free. InfraLens is a free preview: every tool is open without a key until
2027-03-31, and newer preview builds may move that date. After that, some tools need Pro.

## Privacy and support

The skills are text. They run nothing and collect nothing. For InfraLens itself, read the
[privacy notice](https://github.com/foundryeight/infralens-community/blob/main/PRIVACY.md). For help,
see [support](https://github.com/foundryeight/infralens-community/blob/main/SUPPORT.md).

The skills in this folder are under the MIT licence in [LICENSE](LICENSE). InfraLens itself is under
its own [terms](https://github.com/foundryeight/infralens-community/blob/main/TERMS.md).
