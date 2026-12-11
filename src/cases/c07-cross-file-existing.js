import express from 'express';
import { runShell } from '../shared/shell.js';

const app = express();

app.get('/c07', (req, res) => {
  res.send(runShell('git log ' + req.query.ref));
});

export default app;
