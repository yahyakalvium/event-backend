const express = require('express');
const mongoose = require('mongoose');
const { resolve } = require('path');
require('dotenv').config();

const app = express();
const port = 3010;

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.error(`Error connecting to MongoDB: ${error.message}`);
  });

app.use(express.static('static'));

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
}); 

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});