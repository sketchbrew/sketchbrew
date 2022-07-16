const mongoose = require('mongoose');

const colSchema = mongoose.Schema({
  display: String,
  name: String,
  type: String,
  showOnMobile: Boolean,
  numeric: Boolean,
});

const schema = mongoose.Schema({
  updated: String,
  header: String,
  source: String,
  url: String,
  name: String,
  columns: [colSchema],
  data: mongoose.Schema.Types.Mixed,
  mustBeTrue: String,
  timesLoaded: Number,
});

module.exports = mongoose.model('Watchlist', schema);
