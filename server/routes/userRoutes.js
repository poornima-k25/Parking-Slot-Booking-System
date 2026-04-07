const router = require('express').Router();
const { getUsers, getUserBookings } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/',              protect, adminOnly, getUsers);
router.get('/:id/bookings',  protect, getUserBookings);

module.exports = router;
