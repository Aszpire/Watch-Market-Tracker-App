const express = require('express');
const db = require('./db/database');

const app = express();

app.get('/', (req, res) => {
  res.send('Watch Market Tracker API running');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});