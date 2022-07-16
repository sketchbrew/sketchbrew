const express = require('express');
const router = express.Router();
const Watchlist = require('./WatchList');

router.get('/', async (req, res) => {
  const watchlists = await Watchlist.find({}, 'name navDesc');
  res.send(watchlists);
});

router.post('/addWatchlist/:code', async (req, res) => {
  if (req.params.code === '9q34hgqorgmq03kf34fdmscSOMDFQW4F') {
    const filter = { name: req.body.name };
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

router.get('/:list', async (req, res) => {
  const header = await Watchlist.findOne({ name: req.params.list });
  res.send(header);
});

module.exports = router;
