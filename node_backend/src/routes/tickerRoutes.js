const express = require('express');
const router = express.Router();

const Ticker = require('./../models/Ticker');

router.get('/', async (req, res) => {
  const tickers = await Ticker.find();
  res.send(tickers);
});

router.get('/:symbol', async (req, res) => {
  const filter = { symbol: req.params.symbol.toUpperCase() };
  const ticker = await Ticker.findOne(filter);
  res.send(ticker);
});

router.post('/:code', async (req, res) => {
  if (req.params.code === '9q34hgqorgmq03kf34fdmscSOMDFQW4F') {
    const filter = { symbol: req.body.symbol };
    const data = req.body;
    console.log(data);
    const ticker = await Ticker.findOneAndUpdate(filter, data, {
      upsert: true,
    });
    res.send(ticker);
  } else {
    res.send('whoops');
  }
});

module.exports = router;
