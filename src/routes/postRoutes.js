const express = require('express');
const router = express.Router();

const Post = require('./../models/Post');

router.get('/', async (req, res) => {
  const posts = await Post.find();
  res.send(posts);
});

router.post('/', async (req, res) => {
  const post = new Post({
    title: 'Hsdfgsdfgsdfgello',
    content: 'world is pretty coargfadfgadgol',
  });
  await post.save();
  res.send(post);
});

module.exports = router;
