import express from 'express';
import { execFile } from 'node:child_process';

const app = express();
const ALLOWED = new Set(['status', 'log', 'diff']);

app.get('/c08', (req, res) => {
  const sub = req.query.sub;
  if (!ALLOWED.has(sub)) return res.sendStatus(400);
  execFile('git', [sub], (err, out) => res.send(out));
});

export default app;
