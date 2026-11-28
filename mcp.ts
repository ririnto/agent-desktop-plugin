const installed = Bun.which('agent-desktop');
const command = installed
  ? [installed, 'mcp']
  : [Bun.which('bun') ?? process.execPath, 'x', 'agent-desktop', 'mcp'];
if (process.platform !== 'win32' && typeof process.execve === 'function') {
  process.execve(command[0], command);
} else {
  process.exit(await Bun.spawn(command, { stdio: ['inherit', 'inherit', 'inherit'] }).exited);
}
