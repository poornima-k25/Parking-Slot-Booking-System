const router = require('express').Router();
const { getSlots, getSlot } = require('../controllers/slotController');
const { protect } = require('../middleware/auth');

router.get('/',    protect, getSlots);
router.get('/:id', protect, getSlot);

module.exports = router;
