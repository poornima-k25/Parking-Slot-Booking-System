const User    = require('../models/User');
const Booking = require('../models/Booking');

// GET /users  (admin only)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort('-createdAt');
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /users/:id/bookings
exports.getUserBookings = async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user._id.toString() !== req.params.id)
      return res.status(403).json({ message: 'Forbidden' });
    const bookings = await Booking.find({ userId: req.params.id })
      .populate('slotId', 'slotNumber location vehicleType')
      .sort('-createdAt');
    res.json(bookings);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
