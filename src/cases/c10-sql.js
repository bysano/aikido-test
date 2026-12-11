import express from 'express';
import mysql from 'mysql2';

const app = express();
const db = mysql.createConnection({ host: 'localhost', user: 'app', database: 'shop' });

app.get('/c10', (req, res) => {
  db.query("SELECT * FROM orders WHERE id = '" + req.query.id + "'", (err, rows) => res.json(rows));
});

export default app;
