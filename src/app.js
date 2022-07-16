const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const documentationRoutes = require('./routes/documentationRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const tickerRoutes = require('./routes/tickerRoutes');
const sketchRoutes = require('./routes/sketchbrewRoutes');
const stockSpikeRoutes = require('./routes/stock-spike/routes');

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
    const port = process.env.PORT || 8000;

    app.use('/', documentationRoutes);
    app.use('/sketchbrew', sketchRoutes);
    app.use('/api/v1/stock-spike', stockSpikeRoutes);

    app.listen(port, () => {
      console.log(`app runnning on port ${port}`);
    });
  });
