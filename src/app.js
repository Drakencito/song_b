const express = require('express');
const cors = require('cors');
const songRoutes = require('./routes/songs');
const setlistRoutes = require('./routes/setlists');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get('/', (req, res) => {
  res.json({ 
    message: '🎸 MySetlist API',
    endpoints: {
      songs: '/api/songs',
      setlists: '/api/setlists'
    }
  });
});

app.use('/api/songs', songRoutes);
app.use('/api/setlists', setlistRoutes);

// Middleware de errores (debe ir al final)
app.use(errorHandler);

module.exports = app;
