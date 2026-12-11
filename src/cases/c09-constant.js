import express from 'express';
import { exec } from 'node:child_process';

const app = express();

app.get('/c09', (req, res) => {
  exec('uptime', (err, out) => res.send(out));
});

export default app;
