const express = require('express');
const router = express.Router();
const yf = require('yahoo-finance');

router.get('/:symbol', async (req, res) => {
  const data = await yf
    .historical({
      symbol: 'AAPL',
    })
    .map((d) => {
      return { close: d.adjClose, date: d.date };
    });
  res.send(data.slice(0, 180));
});

module.exports = router;
