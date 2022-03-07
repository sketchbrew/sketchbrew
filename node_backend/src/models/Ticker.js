const mongoose = require('mongoose');

const schema = mongoose.Schema({
  symbol: String,
  companyName: String,
  sector: String,
  subIndustry: String,
  dateAdded: Date,
  dollarVol: Number,
  // yearReturn: Number,
  closePrice: Number,
  sma200: Number,
  underAverage: Boolean,
  percentBelowSMA: Number,
  topPutFound: Boolean,
  topPutExp: Date,
  topPutStrike: Number,
  topPutAsk: Number,
  topPutDelta: Number,
  topPutROR: Number,
});

module.exports = mongoose.model('Ticker', schema);
