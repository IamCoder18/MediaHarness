#!/usr/bin/env tsx
import { runCli } from './cli/index.js';
import { runTui } from './tui/index.js';
async function main() {
    // Check if arguments are passed (other than node and script name)
    const isInteractive = process.argv.length <= 2;
    if (isInteractive) {
        // Run TUI
        await runTui();
    }
    else {
        // Run CLI
        runCli(process.argv);
    }
}
main().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
});
