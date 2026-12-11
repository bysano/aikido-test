import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const app = express();

app.get('/c12', (req, res) => {
  const file = path.join('/srv/files', req.query.name);
  res.send(fs.readFileSync(file, 'utf8'));
});

export default app;
