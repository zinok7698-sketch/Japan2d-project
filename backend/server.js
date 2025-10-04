require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 7700;

app.use(cors());
app.use(express.json());

const API_KEY = process.env.FASTFOREX_API_KEY;

app.get('/', (req, res) => {
  res.json({message: 'Japan 2D API'});
});

app.get('/api/forex', async (req, res) => {
  try {
    const response = await fetch('https://api.fastforex.io/fetch-one?from=JPY&to=USD&api_key=' + API_KEY);
    const data = await response.json();
    const price = data.result.USD;
    const twoD = String(price).split('.')[1]?.slice(0, 2) || '00';
    res.json({success: true, twoD: twoD, price: price});
  } catch (error) {
    const fallbackTwoD = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    res.json({success: false, twoD: fallbackTwoD});
  }
});

app.get('/api/health', (req, res) => {
  res.json({status: 'OK', port: PORT});
});

app.listen(PORT, () => {
  console.log('Server started on port ' + PORT);
});
