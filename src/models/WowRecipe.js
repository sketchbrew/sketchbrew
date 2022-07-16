const mongoose = require('mongoose');

const itemSchema = mongoose.Schema({
  name: String,
  id: Number,
  quantity: Number,
});

const schema = mongoose.Schema({
  name: String,
  id: Number,
  profName: String,
  profID: Number,
  profTierName: String,
  profTierID: Number,
  output: itemSchema,
  bom: [itemSchema],
});

module.exports = mongoose.model('wowRecipe', schema);
