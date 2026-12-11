import { execSync } from 'node:child_process';

const target = process.argv[2] || process.env.TARGET_HOST;
console.log(execSync('ping -c 1 ' + target).toString());
