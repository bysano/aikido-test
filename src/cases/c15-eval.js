import express from 'express';

const app = express();

app.post('/c15', express.json(), (req, res) => {
  const result = eval(req.body.expression);
  res.json({ result });
});

export default app;
