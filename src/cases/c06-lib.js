import { execSync } from 'node:child_process';

export function archive(directory) {
  return execSync('tar -czf /tmp/out.tgz ' + directory).toString();
}
