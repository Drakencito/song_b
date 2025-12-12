const express = require('express');
const router = express.Router();
const {
  getAllSetlists,
  getSetlistById,
  createSetlist,
  updateSetlist,
  manageSongs,
  deleteSetlist
} = require('../controllers/setlistController');

router.get('/', getAllSetlists);
router.get('/:id', getSetlistById);
router.post('/', createSetlist);
router.put('/:id', updateSetlist);
router.put('/:id/songs', manageSongs);
router.delete('/:id', deleteSetlist);

module.exports = router;
