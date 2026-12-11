import express from 'express';
import { archive } from './c06-lib.js';

const app = express();

app.get('/c06', (req, res) => {
  res.send(archive(req.query.dir));
});

export default app;
