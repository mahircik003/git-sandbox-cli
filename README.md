# git-sandbox-cli

> Instant, disposable Git environments for safe experimentation

A CLI tool that instantly spins up an ephemeral copy of your current Git repository in a temporary directory using `git worktree`. It automatically mirrors your current state, installs dependencies, drops you into an isolated shell, and deletes the entire sandbox upon exit without touching your main working directory.

## Features (Planned)
- **Lightning Fast:** Uses `git worktree` instead of cloning to instantly share your `.git` object database.
- **Absolute Isolation:** Safely run destructive commands, try out wild refactors, or mess with dependencies.
- **Zero Friction:** Automatically sets up your current branch and uncommitted changes.
- **Auto-Cleanup:** Automatically deletes the worktree and cleans up the temporary directory when you exit the shell.

## Installation

```bash
npm install -g git-sandbox-cli
```

*(Note: This project is currently in early development. Installation instructions will apply once published to npm.)*

## Usage

Navigate to any local git repository and run:

```bash
git-sandbox
```

This will:
1. Create a temporary folder on your machine.
2. Spin up a linked Git worktree.
3. Open a new sub-shell in that directory.
4. Clean everything up when you type `exit`.

## License

MIT License