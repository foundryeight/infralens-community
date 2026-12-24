'use strict';
// Starts the InfraLens MCP server for Claude Code. Claude Code runs this file with Node.js and
// speaks to the server over standard input and output. It reads the project Claude Code has open and the folders
// Claude Code reports for the session.
const { join } = require('node:path');

process.env.INFRALENS_MCP_FROM = 'bundle';
process.env.INFRALENS_CLAUDE_PLUGIN = '1';
// Folders set elsewhere for another InfraLens do not count here.
process.env.INFRALENS_EXTRA_ROOTS = '';
// The optional Pro licence key from the plugin's settings. Blank means Free.
process.env.INFRALENS_LICENCE = process.env.CLAUDE_PLUGIN_OPTION_LICENCE_KEY || '';

// The server reports its own file as the one that was started.
process.argv[1] = join(__dirname, 'dist', 'index.cjs');
require('./dist/index.cjs');
