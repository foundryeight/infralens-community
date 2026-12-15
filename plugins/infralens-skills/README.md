# InfraLens Skills for Claude Code

Two skills that help Claude Code work with engineering files through InfraLens:

- **infralens-qa**: use the InfraLens tools to inspect, measure and compare CAD, GIS, terrain,
  LiDAR, HEC-RAS and PDF plan-set files instead of writing one-off Python scripts, and quote every
  volume with its preliminary QA estimate label.
- **infralens-setup**: when the InfraLens tools are not connected, tell the user how to install the
  free VS Code extension and connect it to Claude Code.

## Install

```
/plugin marketplace add foundryeight/infralens-community
/plugin install infralens-skills@foundryeight
```

This plugin carries skills only. The InfraLens tools come from the extension
([VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=foundryeight.infralens)):
install it, open your project folder and run **InfraLens: Connect AI Agents…**. InfraLens reads
files on your machine and sends project data nowhere.

The skills in this folder are under the MIT licence in [LICENSE](LICENSE). The InfraLens extension
itself is under its own terms ([TERMS.md](../../TERMS.md)).
