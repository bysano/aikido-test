import http from 'node:http';
import { exec } from 'node:child_process';

http.createServer((req, res) => {
  const params = new URL(req.url, 'http://localhost').searchParams;
  exec('nslookup ' + params.get('host'), (err, out) => res.end(out));
}).listen(8080);
