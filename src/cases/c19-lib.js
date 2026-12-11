import { exec } from 'node:child_process';

export function runJob(name) {
  return new Promise((resolve) => exec('job-runner ' + name, (err, out) => resolve(out)));
}
