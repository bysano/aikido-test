import express from 'express';
import { runJob } from './c19-lib.js';

const app = express();

app.post('/c19', async (req, res) => {
  res.send(await runJob('nightly-backup'));
});

export default app;
