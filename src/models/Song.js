const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'El título es obligatorio'],
    trim: true
  },
  artist: {
    type: String,
    required: [true, 'El artista es obligatorio'],
    trim: true
  },
  genre: {
    type: String,
    required: [true, 'El género es obligatorio'],
    enum: ['Rock', 'Blues', 'Jazz', 'Pop', 'Classical', 'Latin', 'Country', 'Funk', 'Metal', 'Other']
  },
  difficulty: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  notes: {
    type: String,
    default: null
  },
  learnedDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  youtubeUrl: {
    type: String,
    default: null
  }
}, { 
  timestamps: true 
});

// Índice para búsquedas rápidas
songSchema.index({ title: 1, artist: 1 });

module.exports = mongoose.model('Song', songSchema);
