const mongoose = require('mongoose');

const setlistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre del setlist es obligatorio'],
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  venue: {
    type: String,
    default: null
  },
  duration: {
    type: Number, // en minutos
    default: 0
  },
  songs: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Song'
  }]
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Setlist', setlistSchema);
