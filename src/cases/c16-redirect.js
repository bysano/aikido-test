import express from 'express';

const app = express();

app.get('/c16', (req, res) => {
  res.redirect(req.query.next);
});

export default app;
