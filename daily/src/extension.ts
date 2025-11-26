import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

export function activate(context: vscode.ExtensionContext) {
  let disposable = vscode.commands.registerCommand('daily.open', async () => {
    const config = vscode.workspace.getConfiguration('dailyNotes');
    let dir = config.get<string>('directory', '~/wiki/750');
    
    // Expand ~ to home directory
    if (dir.startsWith('~/')) {
      dir = path.join(os.homedir(), dir.slice(2));
    }
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Create filename with today's date
	const today = new Date().toISOString().split('T')[0];
    const filepath = path.join(dir, `${today}.md`);
    
    // Create file with timestamp if it doesn't exist
    if (!fs.existsSync(filepath)) {
	  const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
      fs.writeFileSync(filepath, `# ${timestamp}\n\n`);
    }
    
    // Open the file
    const doc = await vscode.workspace.openTextDocument(filepath);
    await vscode.window.showTextDocument(doc);
  });
  
  context.subscriptions.push(disposable);
}
