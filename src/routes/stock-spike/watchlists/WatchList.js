const mongoose = require('mongoose');

const colSchema = mongoose.Schema({
  display: String,
  name: String,
  type: String,
  showOnMobile: Boolean,
});

const schema = mongoose.Schema({
  updated: String,
  name: String,
  navDesc: String,
  header: String,
  subheader: String,
  columns: [colSchema],
  data: mongoose.Schema.Types.Mixed,
  defaultSort: String,
  defaultSortAsc: Boolean,
});

module.exports = mongoose.model('WatchList', schema);
