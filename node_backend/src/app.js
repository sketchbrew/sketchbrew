const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const documentationRoutes = require('./routes/documentationRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const postRoutes = require('./routes/postRoutes');
const tickerRoutes = require('./routes/tickerRoutes');

mongoose
  .connect(
    'mongodb+srv://sketchy:w2tha7FuckmC5qbu@cluster0.paeef.mongodb.net/sketchbrew?retryWrites=true&w=majority',
    {
      useNewUrlParser: true,
    }
  )
  .then(() => {
    const app = express();
    app.use(cors());
    app.use(bodyParser.json());
    const port = 8000;

    app.use('/', documentationRoutes);
    app.use('/watchlists', watchlistRoutes);
    app.use('/posts', postRoutes);
    app.use('/tickers', tickerRoutes);

    app.listen(port, () => {
      console.log(`app runnning on port ${port}`);
    });
  });
