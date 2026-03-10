#!/usr/bin/env node

import { spawnSync, execSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

async function run() {
    console.log('🚀 Starting git-sandbox...');

    // 1. Ensure we are in a Git repository
    try {
        execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
    } catch (e) {
        console.error('Error: You must run this command inside a Git repository.');
        process.exit(1);
    }

    // 2. Setup temporary directory for the sandbox
    const repoName = path.basename(process.cwd());
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), `git-sandbox-${repoName}-`));
    const branchName = `sandbox-${Date.now()}`;

    console.log(`📦 Creating ephemeral worktree in ${tempDir}...`);

    try {
        // 3. Create a git worktree
        // TODO: Handle uncommitted changes (stash & pop or copy to worktree)
        execSync(`git worktree add -b ${branchName} ${tempDir}`, { stdio: 'inherit' });

        // 4. Install dependencies if needed (placeholder)
        // TODO: Detect package manager (npm, yarn, pnpm) and run install inside tempDir
        
        console.log('🛡️  Dropping you into the sandbox shell. Type "exit" when done.\n');

        // 5. Spawn isolated shell
        const shell = process.env.SHELL || 'bash';
        spawnSync(shell, [], {
            cwd: tempDir,
            stdio: 'inherit'
        });

        console.log('\n🧹 Shell exited. Cleaning up sandbox...');

    } catch (err) {
        console.error('An error occurred during sandbox execution:', err);
    } finally {
        // 6. Cleanup: remove worktree and delete branch
        try {
            execSync(`git worktree remove --force ${tempDir}`, { stdio: 'ignore' });
            execSync(`git branch -D ${branchName}`, { stdio: 'ignore' });
            // Make sure the temp directory is fully removed
            if (fs.existsSync(tempDir)) {
                fs.rmSync(tempDir, { recursive: true, force: true });
            }
            console.log('✨ Sandbox destroyed safely.');
        } catch (cleanupErr) {
            console.error('Warning: Failed to fully clean up worktree or temp dir.', cleanupErr);
        }
    }
}

run().catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
});