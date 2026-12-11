import { execSync } from 'node:child_process';

export function runShell(command) {
  return execSync(command).toString();
}
