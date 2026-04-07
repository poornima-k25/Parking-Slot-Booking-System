const Booking = require('../models/Booking');
const Slot    = require('../models/Slot');

// POST /bookings
exports.createBooking = async (req, res) => {
  try {
    const { slotId, vehicleNumber, startTime, endTime } = req.body;
    if (!slotId || !vehicleNumber || !startTime || !endTime)
      return res.status(400).json({ message: 'All fields required' });

    const start = new Date(startTime);
    const end   = new Date(endTime);
    if (isNaN(start) || isNaN(end))   return res.status(400).json({ message: 'Invalid date format' });
    if (start >= end)                  return res.status(400).json({ message: 'End time must be after start time' });
    if (start < new Date())            return res.status(400).json({ message: 'Start time cannot be in the past' });

    const slot = await Slot.findById(slotId);
    if (!slot)                       return res.status(404).json({ message: 'Slot not found' });
    if (slot.status !== 'Available') return res.status(400).json({ message: 'Slot is not available' });

    // Overlap check
    const overlap = await Booking.findOne({
      slotId, status: 'Active',
      startTime: { $lt: end },
      endTime:   { $gt: start },
    });
    if (overlap) return res.status(409).json({ message: 'Slot already booked for this time period' });

    const booking = await Booking.create({ userId: req.user._id, slotId, vehicleNumber, startTime: start, endTime: end });
    slot.status = 'Occupied';
    await slot.save();

    await booking.populate([{ path: 'userId', select: 'username email' }, { path: 'slotId' }]);
    res.status(201).json(booking);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /bookings  (admin = all, user = own)
exports.getBookings = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { userId: req.user._id };
    const bookings = await Booking.find(filter)
      .populate('userId', 'username email')
      .populate('slotId', 'slotNumber location vehicleType')
      .sort('-createdAt');
    res.json(bookings);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /bookings/:id  (cancel)
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (req.user.role !== 'admin' && booking.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });
    if (booking.status !== 'Active')
      return res.status(400).json({ message: 'Only active bookings can be cancelled' });

    booking.status = 'Cancelled';
    await booking.save();

    // Free slot if no other active booking exists for it
    const other = await Booking.findOne({ slotId: booking.slotId, status: 'Active' });
    if (!other) await Slot.findByIdAndUpdate(booking.slotId, { status: 'Available' });

    res.json({ message: 'Booking cancelled' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PATCH /bookings/:id/pay
exports.payBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (req.user.role !== 'admin' && booking.userId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });
    booking.paymentStatus = 'Paid';
    await booking.save();
    res.json({ message: 'Payment successful', booking });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
