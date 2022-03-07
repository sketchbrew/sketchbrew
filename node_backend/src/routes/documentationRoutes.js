const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('welcome to the sketchbrew API. documentation coming soon');
});

module.exports = router;
