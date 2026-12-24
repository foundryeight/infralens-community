# InfraLens privacy notice (preview)

Version 3, 23 December 2026. From Foundry Eight LLC, the publisher of InfraLens. This notice
describes what the InfraLens preview does; it is not part of the licence ([TERMS.md](TERMS.md)).

## 1. In short

**During the preview, InfraLens reads any local file you or your agent open, read-only; never credential or system files; sends none of your files anywhere.** Its only network request is one
anonymous count of installs and updates, sent once for each version and only while your editor's
telemetry is on (section 2). It has
no account. InfraLens never sends your project files, their contents, names, paths or coordinates anywhere; an AI agent you connect reads what InfraLens
answers or writes for it (section 3). We therefore hold no personal data about you
from your use of InfraLens.

## 2. What InfraLens sends, and what it does not do

- **One count of installs and updates.** A minute or two after a new version of the InfraLens
  extension first starts, and only while your editor's telemetry is on (`telemetry.telemetryLevel`
  set to `all`), it sends one request to foundryeight.com saying which InfraLens version started,
  whether it was a new install or an update, and in which kind of editor: VS Code, Cursor, Windsurf,
  Antigravity, VSCodium, Code - OSS or other. It carries no file, path, name, workspace, machine,
  user or install identifier, and not the version you updated from: nothing we keep links one count
  to another. It is sent once for each version (tried at most three times); editor windows opened at
  the same moment may each send it. Like any web request it reaches us from your IP address; we
  keep only the count, by day, version, editor and whether it was an install or an update, and do
  not store IP addresses with it. Turn it off with the `infralens.countInstall` setting, or by turning your editor's telemetry off. The
  command line and the MCP server never send it.
- It contains no other telemetry, analytics or crash reporting.
- It makes no other network request. This is checked before every release by automated scans of
  the shipped code, which allow that one request, from one small part of the extension, to one
  address, and nothing else; the viewer's content security policy blocks connections; and the
  command line and its background workers switch network access off before they start.
- It does not upload, sync or back up your files anywhere.

## 3. Others you may share data with

- **The editor and the extension stores.** VS Code, Cursor, Windsurf, Antigravity and other
  editors, the Visual Studio Marketplace and Open VSX may collect data under their own privacy
  policies, for example when you install or update an extension. That is between you and them.
- **AI agents.** In a trusted workspace, InfraLens's agent tools are available to the AI agents in
  your editor, and the editor asks you before an agent runs one. Agents outside the editor can use
  them only after you connect one yourself. By default, InfraLens reads any local file your agent
  names, read-only, and refuses credential, browser-profile, agent-configuration and system files;
  setting `infralens.agentFileAccess` to `listedFoldersOnly` in your user settings confines tools to
  your open workspace folders and `infralens.extraAllowedRoots`. That setting covers the editor and
  the connections made from it, not the separately installed Claude app bundle or Gemini CLI
  extension. The InfraLens plugin for Claude Code reads the open project and the other folders Claude
  Code lists for your session: those you add, and any in your settings or the project's settings.
  It refuses the same credential and system files and saves no data derived from yours. Its answers can contain file and layer names, coordinates, attribute
  values and pictures of your data. The agent may send them to its model provider. That is governed
  by the agent's and the provider's terms, not by us. **InfraLens: Agent Tools in This Workspace**
  turns off editor tools. Stop separate MCP processes and remove their client entries
  to disconnect them. Connected agents can save
  results only in a folder you pick for the project; a server started by hand needs one named at launch.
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
| Your choices: agent tools allowed per workspace, file-access mode (`anyLocalFile` or `listedFoldersOnly`), optional listed folders, the coordinate systems, units, columns and raster readings you chose for files, notices already shown, the last version counted (section 2), which agent guidance files were written | The editor's state, `infralens-state.json` in the editor's storage for InfraLens, and your settings | Change them in InfraLens or in settings; uninstall |
| The results folder you pick for a project, if you pick one: its path and the project's | `results-folders/` in the editor's storage for InfraLens | **Results Folder for AI Agents** → **Turn Off** |
| The InfraLens log | The editor's Output panel and log folder. File kinds, sizes and timings, the InfraLens, platform and editor versions; names only if you turn on **Log File Names** | Managed by the editor |
| A licence key, if you enter one (none is needed in the preview) | The editor's secret storage | **InfraLens: Remove Licence** |
| Agent connections you make with **Connect AI Agents** | An `infralens` entry naming the editor's runtime, the launcher script and your primary workspace folder (for relative paths) in the settings file of each agent you pick; a one-time `.infralens-backup` beside each file; for Claude Code, `skills/infralens/` in its folder (`~/.claude`, or `CLAUDE_CONFIG_DIR`); if you choose guidance, `~/.claude/skills/infralens-qa/SKILL.md` and Windsurf's global rules; the supervising launcher script and `infralens-state.json` in the editor's storage | **Remove Agent Guidance** removes the guidance files; **Disconnect AI Agents** or manual deletion removes the entries and the plugin folder; uninstalling removes none of them |
| **Copy MCP Server Configuration** | The launcher command and primary workspace folder path, on your clipboard | Paste or replace it |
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
