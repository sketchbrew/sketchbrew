const mongoose = require('mongoose');

const videoSchema = mongoose.Schema({
  id: String,
  title: String,
  length: String,
  thumbnailUrl: String,
  views: String,
  status: String,
});

const schema = mongoose.Schema({
  id: String,
  updated: Date,
  shareCode: String,
  videos: [videoSchema],
});

module.exports = mongoose.model('Room', schema);
