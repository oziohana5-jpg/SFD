const express = require('express');
const path = require('path');
const https = require('https');
const app = express();
const PORT = process.env.PORT || 3000;
const SITE_URL = 'https://spammer-il.onrender.com';

app.use(express.static(__dirname));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  setInterval(() => {
    https.get(SITE_URL, (res) => {
      console.log(`Ping: ${res.statusCode}`);
    }).on('error', () => {});
  }, 5 * 60 * 1000);
});
