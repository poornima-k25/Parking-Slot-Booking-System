const router = require('express').Router();
const { createSlot, updateSlot, deleteSlot } = require('../controllers/slotController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/slots',       protect, adminOnly, createSlot);
router.put('/slots/:id',    protect, adminOnly, updateSlot);
router.delete('/slots/:id', protect, adminOnly, deleteSlot);

module.exports = router;
