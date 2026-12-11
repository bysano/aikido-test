import express from 'express';
import { exec } from 'node:child_process';

const app = express();

app.get('/c02', (req, res) => {
  const target = req.query.host;
  const command = 'ping -c 1 ' + target;
  exec(command, (err, out) => res.send(out));
});

export default app;
