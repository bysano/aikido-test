import express from 'express';

const app = express();

app.get('/c13', async (req, res) => {
  const response = await fetch(req.query.url);
  res.send(await response.text());
});

export default app;
