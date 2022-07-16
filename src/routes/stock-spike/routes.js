const express = require('express');
const router = express.Router();
const watchlistRoutes = require('./watchlists/watchlists');

router.use('/watchlists', watchlistRoutes);

module.exports = router;
