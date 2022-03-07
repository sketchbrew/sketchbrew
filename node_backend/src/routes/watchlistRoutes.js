const express = require('express');
const router = express.Router();
const fs = require('fs');
const { watch } = require('./../models/Ticker');
const Ticker = require('./../models/Ticker');
const Watchlist = require('./../models/Watchlist');

router.get('/', async (req, res) => {
  const watchlists = await Watchlist.find({}, 'header name url');
  // console.log(watchlists);
  res.send(watchlists);
});

router.get('/:list', async (req, res) => {
  const lists = {
    'etf-momentum': 'etf_rank',
    'sma-momentum': 'sma_momentum',
    sp500: 'sp500',
    'top-liquid': 'top_liquid',
    'sp500-puts': 'top_puts',
  };

  const header = await Watchlist.findOne({ name: req.params.list });

  await Watchlist.findOneAndUpdate(
    { name: req.params.list },
    { timesLoaded: header.timesLoaded + 1 }
  );

  const startCol = header.mustBeTrue + ' symbol';
  const cols = header.columns.reduce((s, x) => s + ' ' + x.name, startCol);
  const tickers = await Ticker.find({}, cols);

  if (header.mustBeTrue !== 'na') {
    header.data = tickers.filter((x) => x[header.mustBeTrue]);
  } else {
    header.data = tickers;
  }

  console.log(header);
  res.send(header);
});

router.post('/update/:id/:code', (req, res) => {
  if (req.params.code === '9q34hgqorgmq03kf34fdmscSOMDFQW4F') {
    fs.writeFileSync(
      `watchlists/${req.params.id}.json`,
      JSON.stringify(req.body)
    );
    res.send('success!');
  } else {
    res.send('whoops');
  }
});

router.post('/addWatchlist/:code', async (req, res) => {
  if (req.params.code === '9q34hgqorgmq03kf34fdmscSOMDFQW4F') {
    const filter = { url: req.body.url };
    const data = req.body;
    console.log(data);
    const watchlist = await Watchlist.findOneAndUpdate(filter, data, {
      upsert: true,
    });
    res.send('success werewr!');
  } else {
    res.send('whoops wer ew');
  }
});

module.exports = router;
