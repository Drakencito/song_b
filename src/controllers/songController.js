const Song = require('../models/Song');

// GET /api/songs - Obtener todas las canciones
exports.getAllSongs = async (req, res, next) => {
  try {
    const songs = await Song.find().sort({ learnedDate: -1 });
    res.json({
      success: true,
      count: songs.length,
      data: songs
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/songs/:id - Obtener una canción por ID
exports.getSongById = async (req, res, next) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Canción no encontrada'
      });
    }
    res.json({
      success: true,
      data: song
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/songs - Crear nueva canción
exports.createSong = async (req, res, next) => {
  try {
    const song = await Song.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Canción agregada exitosamente',
      data: song
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/songs/:id - Actualizar canción
exports.updateSong = async (req, res, next) => {
  try {
    const song = await Song.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Canción no encontrada'
      });
    }
    res.json({
      success: true,
      message: 'Canción actualizada',
      data: song
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/songs/:id - Eliminar canción
exports.deleteSong = async (req, res, next) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Canción no encontrada'
      });
    }
    res.json({
      success: true,
      message: 'Canción eliminada exitosamente'
    });
  } catch (error) {
    next(error);
  }
};
