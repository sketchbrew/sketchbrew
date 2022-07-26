const express = require('express');
const router = express.Router();
const watchlistRoutes = require('./watchlists/watchlists');
const tickerRoutes = require('./tickers/tickers');

router.use('/watchlists', watchlistRoutes);
router.use('/tickers', tickerRoutes);

module.exports = router;
