// backend/server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/data', (req, res) => {
  fs.readFile('database.txt', 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading database file');
      return;
    }
    try {
      const items = data.trim().split('\n').map(line => JSON.parse(line));
      res.json(items);
    } catch (parseError) {
      res.status(500).send('Error parsing database file');
    }
  });
});

app.post('/data', (req, res) => {
  const filePath = path.join(__dirname, 'database.txt');
  const orderData = JSON.stringify(req.body) + '\n';
  console.log('Received order data:', req.body);
  console.log('Stringified order data:', orderData);
  fs.appendFile(filePath, orderData, (err) => {
    if (err) {
      return res.status(500).send('Error writing to file');
    }
    res.send('Order saved to database.txt');
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});