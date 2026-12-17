# InfraLens privacy notice (preview)

Version 1, 14 December 2026. From Foundry Eight LLC, the publisher of InfraLens. This notice
describes what the InfraLens preview does; it is not part of the licence ([TERMS.md](TERMS.md)).

## 1. In short

**During the preview, InfraLens sends nothing to us or to anyone.** It makes no network request,
collects no telemetry or usage statistics, and has no account. InfraLens never sends your project files,
their contents, names, paths or coordinates anywhere; an AI agent you connect reads what InfraLens
answers or writes for it (section 3). We therefore hold no personal data about you
from your use of InfraLens.

## 2. What InfraLens does not do

- It contains no telemetry, analytics or crash reporting, and does not use the editor's telemetry
  service.
- It makes no network request. This is checked before every release by automated scans of the
  shipped code; the viewer's content security policy blocks connections; and the command line and
  its background workers switch network access off before they start.
- It does not upload, sync or back up your files anywhere.

## 3. Others you may share data with

- **The editor and the extension stores.** VS Code, Cursor, Windsurf, Antigravity and other
  editors, the Visual Studio Marketplace and Open VSX may collect data under their own privacy
  policies, for example when you install or update an extension. That is between you and them.
- **AI agents.** In a trusted workspace, InfraLens's agent tools are available to the AI agents in
  your editor, and the editor asks you before an agent runs one. Agents outside the editor can use
  them only after you connect one yourself. Its answers can contain file and layer names, coordinates, attribute
  values and pictures of your data. The agent may send them to its model provider. That is governed
  by the agent's and the provider's terms, not by us. **InfraLens: Agent Tools in This Workspace**
  turns off editor tools. Stop separate MCP processes and remove their client entries
  to disconnect them. Standalone compute output requires a directory authorized at launch.
  Cached data is controlled separately. The optional Connect package is separate from
  the VSIX and contacts the database hosts you configure.
- **What you choose to send us.** If you email us or file a report, we receive what you send. The
  diagnostics report (**InfraLens: Run Diagnostics**) is made on your computer, holds file kinds,
  sizes, timings, graphics information and InfraLens's settings, is designed to hold no file
  names, paths or coordinates, and goes nowhere unless you send it. Check it before you send it. Please never send project files or their names, paths or coordinates.

## 4. What InfraLens keeps on your computer

All of this stays on your computer (or the remote machine your editor is connected to). InfraLens
never sends it anywhere. Uninstalling InfraLens does not remove files outside the editor's storage
(the Windows cache folder, a workspace cache, the command line's file from older versions, agent settings): remove
those as shown. Some editors retain global storage after uninstall. Clear derived data
before removal and review any remaining samples, exports, server settings and backup files.
A backup of a client configuration can contain its credentials. Protect it like the original.

| What | Where | How to remove it |
| --- | --- | --- |
| Derived data (overview pyramids, point-cloud indexes, parsed surfaces), up to the cache limit (10 GB by default) | Windows: `%LOCALAPPDATA%\InfraLens\cache`; elsewhere: the editor's storage for InfraLens; or a `.infralens-cache/` folder (with a `.gitignore`) in your workspace if you choose; the command line only where `--cache` points | **InfraLens: Clear Cache**, or delete the folder |
| An acceptance of the licence kept by versions before 0.3.8 (its version only; nothing reads it now) | The editor's state for InfraLens; for the command line, a `terms-accepted` file in your configuration folder (`%APPDATA%\InfraLens`, `~/Library/Application Support/InfraLens` or `~/.config/infralens`) | Uninstall, or delete the file |
| Up to 8 recently opened file paths, for the Start view | The editor's state for InfraLens on that computer (a remote window keeps its own list, named by the remote machine); not synced | **Clear Recent Files**, or uninstall |
| Your choices: agent tools allowed per workspace, extra folders you confirmed, the coordinate systems, units, columns and raster readings you chose for files, notices already shown, which agent guidance files were written | The editor's state and your settings | Change them in InfraLens or in settings; uninstall |
| The InfraLens log | The editor's Output panel and log folder. File kinds, sizes and timings, the InfraLens, platform and editor versions; names only if you turn on **Log File Names** | Managed by the editor |
| A licence key, if you enter one (none is needed in the preview) | The editor's secret storage | **InfraLens: Remove Licence** |
| Agent connections you make with **Connect AI Agents** | An `infralens` entry naming your workspace folders, and any extra folders you allowed, in the settings file of each agent you pick; a one-time `.infralens-backup` beside each file; for Claude Code, `skills/infralens/` in its folder (`~/.claude`, or `CLAUDE_CONFIG_DIR`); if you choose guidance, `~/.claude/skills/infralens-qa/SKILL.md` and Windsurf's global rules; a launcher script in the editor's storage | **Remove Agent Guidance** removes the guidance files; delete the entries and the plugin folder yourself; uninstalling removes none of them |
| **Copy MCP Server Configuration** | The same folder paths, on your clipboard | Paste or replace it |
| The sample site, if you open it | The editor's storage for InfraLens | Remove the sample folder from extension storage if retained |
| Map documents (`.infralens.json`) and exports | Only where you save them | Delete them |

InfraLens does not change the drawings, surfaces, point clouds or GIS files it reads, and never
uses the system's temporary folder for derived data.

## 5. Sign-in (not in the preview)

Paid plans planned for version 1.0 will let you sign in to renew a licence. Before that ships, this
notice will be updated, and you will agree to the terms that apply when you start a trial or buy. InfraLens will then contact
one licence host only to sign in and renew a licence, never with project data, and never if you
switch sign-in off.

## 6. Your rights

Because we hold no personal data from your use of the preview, there is usually nothing for us to
access, correct or delete. If you have written to us, you may ask for a copy of what we hold or for
its deletion. Depending on where you live (for example under the GDPR, the UK GDPR or California
law) you may have further rights, including to complain to a data-protection authority. We do not
sell or share personal information for advertising.

InfraLens is a professional tool and is not directed at children.

## 7. Changes and contact

We will update this notice when what InfraLens does changes, and say so in the release notes. Each
version carries its date.

Contact: Foundry Eight LLC, 5900 Balcones Dr #31418, Austin, TX 78731, United States. Security
reports: see [SECURITY.md](SECURITY.md).
