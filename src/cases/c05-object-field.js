import express from 'express';
import { exec } from 'node:child_process';

const app = express();

function launch(options) {
  exec(options.command, () => {});
}

app.post('/c05', express.json(), (req, res) => {
  const options = { command: req.body.command, retries: 1 };
  launch(options);
  res.sendStatus(202);
});

export default app;
