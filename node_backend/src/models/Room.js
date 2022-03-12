const mongoose = require('mongoose');

const videoSchema = mongoose.Schema({
  url: String,
  title: String,
  length: String,
  thumbnailUrl: String,
  views: String,
});

const schema = mongoose.Schema({
  id: String,
  updated: Date,
  shareCode: String,
  videos: [videoSchema],
});

module.exports = mongoose.model('Room', schema);
