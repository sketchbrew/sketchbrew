const express = require('express');
const router = express.Router();
const axios = require('axios');

const Room = require('./../models/Room');

router.post('/create-room', async (req, res) => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let id = '';
  for (let i = 0; i < 5; i++) {
    id += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  const room = Room({
    id: id,
    shareCode: 'whatever this is',
    videos: [],
    updated: Date.now(),
  });
  await room.save();
  res.send(room);
});

router.get('/room/:id', async (req, res) => {
  const filter = { id: req.params.id.toUpperCase() };
  const room = await Room.findOne(filter);
  res.send(room);
});

router.post('/room/:id/add', async (req, res) => {
  const filter = { id: req.params.id.toUpperCase() };
  const room = await Room.findOne(filter);
  const video = req.body;
  if (room.videos.length === 0) {
    video.status = 'playing';
  } else {
    video.status = 'queued';
  }
  room.videos.push(video);
  await room.save();
  res.send(room);
});

router.get('/room/:id/get-next', async (req, res) => {
  const filter = { id: req.params.id.toUpperCase() };
  const room = await Room.findOne(filter);

  const currentVid = room.videos.find((v) => v.status === 'playing');
  const nextVid = room.videos.find((v) => v.status === 'queued');

  currentVid.status = 'played';
  nextVid.status = 'playing';
  room.save();
  res.send('ok');
});

router.get('/room/:id/:video', async (req, res) => {
  const filter = { id: req.params.id.toUpperCase() };
  const room = await Room.findOne(filter);

  let found = false;
  room.videos.forEach((vid) => {
    if (vid.id === req.params.video) {
      vid.status = 'playing';
      found = true;
    } else if (found) {
      vid.status = 'queued';
    } else {
      vid.status = 'played';
    }
  });
  await room.save();
  res.send(room);
});

router.get('/search/:terms', async (req, res) => {
  const baseUrl = 'https://youtube.com/results?search_query=';
  const url = baseUrl + encodeURIComponent(req.params.terms);
  const fields = [
    'videoId',
    'title',
    'lengthText',
    'viewCountText',
    'thumbnail',
  ];
  const results = [];
  axios.get(url).then((data) => {
    const html = data.data;
    const index = 'var ytInitialData';
    const start = html.indexOf(index) + index.length + 3;
    const end = html.indexOf('};', start) + 1;
    const initialData = JSON.parse(html.slice(start, end));
    const videos =
      initialData.contents.twoColumnSearchResultsRenderer.primaryContents
        .sectionListRenderer.contents[0].itemSectionRenderer.contents;

    videos.forEach((item) => {
      if (Object.keys(item).includes('videoRenderer')) {
        const vid = item.videoRenderer;
        console.log(vid);
        if (fields.every((f) => Object.keys(vid).includes(f))) {
          results.push({
            id: vid.videoId,
            title: vid.title.runs[0].text,
            length: vid.lengthText.simpleText,
            views: vid.viewCountText.simpleText,
            thumbnailUrl: vid.thumbnail.thumbnails[0].url,
          });
        }
      }
    });
    res.send(results.slice(0, 5));
  });
});

module.exports = router;
