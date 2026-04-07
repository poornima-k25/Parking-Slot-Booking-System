const router = require('express').Router();
const { createBooking, getBookings, cancelBooking, payBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

router.post('/',          protect, createBooking);
router.get('/',           protect, getBookings);
router.delete('/:id',     protect, cancelBooking);
router.patch('/:id/pay',  protect, payBooking);

module.exports = router;
