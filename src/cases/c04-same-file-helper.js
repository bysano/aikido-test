import express from 'express';
import { exec } from 'node:child_process';

const app = express();

function runTool(name) {
  return new Promise((resolve) => exec('tool ' + name, (err, out) => resolve(out)));
}

app.get('/c04', async (req, res) => {
  res.send(await runTool(req.query.name));
});

export default app;
