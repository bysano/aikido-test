import express from 'express';
import { exec } from 'node:child_process';

const app = express();

app.get('/c03', (req, res) => {
  const { cmd } = req.query;
  exec(`sh -c "${cmd}"`, (err, out) => res.send(out));
});

export default app;
