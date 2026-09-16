import { execSync } from 'node:child_process';

// Ctrl+C rarely reaches Metro on Windows: pnpm spawns it through several cmd.exe
// layers and none of them forward the console event to the grandchild, so the
// node process survives holding the port. Go by the port instead of the tree.

const PORT = Number(process.argv[2] ?? 8081);
const isWindows = process.platform === 'win32';

const run = (command) => {
  try {
    return execSync(command, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
};

const listeningPids = () => {
  if (!isWindows) {
    return run(`lsof -ti tcp:${PORT} -sTCP:LISTEN`).split('\n').filter(Boolean);
  }

  return [...run('netstat -ano -p tcp').matchAll(/\s+TCP\s+\S+:(\d+)\s+\S+\s+LISTENING\s+(\d+)/g)]
    .filter(([, port]) => Number(port) === PORT)
    .map(([, , pid]) => pid);
};

const pids = [...new Set(listeningPids())];

if (pids.length === 0) {
  console.log(`Nothing is listening on port ${PORT}.`);
  process.exit(0);
}

for (const pid of pids) {
  run(isWindows ? `taskkill /F /T /PID ${pid}` : `kill -9 ${pid}`);
  console.log(`Stopped pid ${pid} (port ${PORT}).`);
}
