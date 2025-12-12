const Setlist = require('../models/Setlist');
const Song = require('../models/Song');

// GET /api/setlists - Obtener todos los setlists
exports.getAllSetlists = async (req, res, next) => {
  try {
    const setlists = await Setlist.find()
      .populate('songs', 'title artist duration')
      .sort({ date: -1 });
    res.json({
      success: true,
      count: setlists.length,
      data: setlists
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/setlists/:id - Obtener setlist por ID
exports.getSetlistById = async (req, res, next) => {
  try {
    const setlist = await Setlist.findById(req.params.id)
      .populate('songs');
    if (!setlist) {
      return res.status(404).json({
        success: false,
        message: 'Setlist no encontrado'
      });
    }
    res.json({
      success: true,
      data: setlist
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/setlists - Crear nuevo setlist
exports.createSetlist = async (req, res, next) => {
  try {
    const setlist = await Setlist.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Setlist creado exitosamente',
      data: setlist
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/setlists/:id - Actualizar setlist
exports.updateSetlist = async (req, res, next) => {
  try {
    const setlist = await Setlist.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!setlist) {
      return res.status(404).json({
        success: false,
        message: 'Setlist no encontrado'
      });
    }
    res.json({
      success: true,
      message: 'Setlist actualizado',
      data: setlist
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/setlists/:id/songs - Agregar/quitar canción del setlist
exports.manageSongs = async (req, res, next) => {
  try {
    const { action, songId } = req.body;
    const setlist = await Setlist.findById(req.params.id);
    
    if (!setlist) {
      return res.status(404).json({
        success: false,
        message: 'Setlist no encontrado'
      });
    }

    // Verificar que la canción exista
    const song = await Song.findById(songId);
    if (!song) {
      return res.status(404).json({
        success: false,
        message: 'Canción no encontrada'
      });
    }

    if (action === 'add') {
      if (!setlist.songs.includes(songId)) {
        setlist.songs.push(songId);
      }
    } else if (action === 'remove') {
      setlist.songs = setlist.songs.filter(id => id.toString() !== songId);
    }

    await setlist.save();
    await setlist.populate('songs');

    res.json({
      success: true,
      message: `Canción ${action === 'add' ? 'agregada' : 'eliminada'}`,
      data: setlist
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/setlists/:id - Eliminar setlist
exports.deleteSetlist = async (req, res, next) => {
  try {
    const setlist = await Setlist.findByIdAndDelete(req.params.id);
    if (!setlist) {
      return res.status(404).json({
        success: false,
        message: 'Setlist no encontrado'
      });
    }
    res.json({
      success: true,
      message: 'Setlist eliminado exitosamente'
    });
  } catch (error) {
    next(error);
  }
};
