const express = require('express');
const router = express.Router();

const WowRecipe = require('./../models/WowRecipe');

router.get('/', async (req, res) => {
  const recipes = await WowRecipe.find();
  res.send(recipes);
});

router.get('/:id', async (req, res) => {
  const filter = { id: req.params.id };
  const recipe = await WowRecipe.findOne(filter);
  res.send(recipe);
});

router.post('/:code', async (req, res) => {
  if (req.params.code === '9q34hgqorgmq03kf34fdmscSOMDFQW4F') {
    const filter = { id: req.body.id };
    const data = req.body;
    console.log(data);
    const recipe = await WowRecipe.findOneAndUpdate(filter, data, {
      upsert: true,
    });
    res.send(recipe);
  } else {
    res.send('whoops');
  }
});

module.exports = router;
