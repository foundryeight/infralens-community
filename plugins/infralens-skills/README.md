# InfraLens Skills for Claude Code

Two skills help Claude Code work with engineering files through InfraLens.

- **infralens-qa** helps Claude Code inspect, measure and compare CAD, GIS, terrain, LiDAR,
  HEC-RAS and PDF plan-set files and label every volume as a preliminary QA estimate.
- **infralens-setup** helps you connect through an editor, the Claude app or Claude Code.

## Install

```
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens-skills@foundryeight
```

This plugin carries skills only. If you already have a working InfraLens connection, keep it.
For the tools, choose one connection per app in the [setup guide](../../docs/agent-apps.md).
It covers the editor extension and the standalone options.

The skills in this folder are under the MIT licence in [LICENSE](LICENSE). The InfraLens extension
itself is under its own terms ([TERMS.md](../../TERMS.md)).
