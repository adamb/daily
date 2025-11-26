# Daily Notes

A simple VS Code extension to quickly create and open daily notes.

## Features

- Press `Cmd+Shift+D` (Mac) or `Ctrl+Shift+D` (Windows/Linux) to create/open today's note
- Creates a new markdown file named with today's date (e.g., `2025-11-26.md`)
- Adds a timestamp header when creating new files (format: `2025-11-26 10:46:28`)
- Configurable directory location

## Configuration

Set your notes directory in VS Code settings:
"dailyNotes.directory": "~/wiki/750"

Copied!
Default is `~/wiki/750`.

## Usage

1. Press `Cmd+Shift+D` (or `Ctrl+Shift+D`)
2. Your daily note opens automatically
3. If the file already exists for today, it just opens it

## Building and Installing

### Prerequisites
brew install node npm install -g @vscode/vsce

Copied!
### Build and Package
npm install npm run compile vsce package --allow-missing-repository

Copied!
This creates a `.vsix` file.

### Install in VS Code
1. Open VS Code
2. Go to Extensions (`Cmd+Shift+X`)
3. Click the "..." menu at the top right
4. Choose "Install from VSIX..."
5. Select the `daily-X.X.X.vsix` file

## Development Notes

Built with assistance from [solveit](https://solveit.fast.ai/)

For the full dialog [click here](https://share.solve.it.com/d/a593a00e2013c0db675e4bad7c36e289)