import { execSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const port = Number(process.env.PORT || 5000);

const isPortLine = (line) => line.includes(`:${port}`) && (line.includes('LISTENING') || line.includes('LISTEN'));

const killWindowsPortProcesses = () => {
  let output = '';
  try {
    output = execSync('netstat -ano -p tcp', { stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8' });
  } catch {
    return;
  }

  const pids = output
    .split(/\r?\n/)
    .filter(isPortLine)
    .map((line) => line.trim().split(/\s+/).pop())
    .filter(Boolean)
    .filter((pid, index, arr) => arr.indexOf(pid) === index);

  for (const pid of pids) {
    try {
      execSync(`taskkill /PID ${pid} /F`, { stdio: 'ignore' });
      console.log(`Freed port ${port} by stopping PID ${pid}`);
    } catch {
      // Ignore inability to kill non-owned processes.
    }
  }
};

const killUnixPortProcesses = () => {
  let output = '';
  try {
    output = execSync(`lsof -ti tcp:${port}`, { stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8' });
  } catch {
    return;
  }

  const pids = output
    .split(/\r?\n/)
    .map((pid) => pid.trim())
    .filter(Boolean)
    .filter((pid, index, arr) => arr.indexOf(pid) === index);

  for (const pid of pids) {
    try {
      execSync(`kill -9 ${pid}`, { stdio: 'ignore' });
      console.log(`Freed port ${port} by stopping PID ${pid}`);
    } catch {
      // Ignore inability to kill non-owned processes.
    }
  }
};

if (os.platform() === 'win32') {
  killWindowsPortProcesses();
} else {
  killUnixPortProcesses();
}
