const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const documentationRoutes = require('./routes/documentationRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const tickerRoutes = require('./routes/tickerRoutes');
const sketchRoutes = require('./routes/sketchbrewRoutes');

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
    app.use('/tickers', tickerRoutes);
    app.use('/sketchbrew', sketchRoutes);

    app.listen(process.env.PORT || 5000, () => {
      console.log(`app runnning on port ${process.env.PORT || 5000}`);
    });
  });
