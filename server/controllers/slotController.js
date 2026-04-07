const Slot    = require('../models/Slot');
const Booking = require('../models/Booking');

// GET /slots
exports.getSlots = async (req, res) => {
  try {
    const filter = {};
    if (req.query.location)    filter.location    = new RegExp(req.query.location, 'i');
    if (req.query.vehicleType) filter.vehicleType = req.query.vehicleType;
    res.json(await Slot.find(filter).sort('slotNumber'));
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /slots/:id
exports.getSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    res.json(slot);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /admin/slots
exports.createSlot = async (req, res) => {
  try {
    const { slotNumber, location, vehicleType } = req.body;
    if (!slotNumber || !location || !vehicleType)
      return res.status(400).json({ message: 'All fields required' });
    if (await Slot.findOne({ slotNumber: slotNumber.toUpperCase() }))
      return res.status(409).json({ message: 'Slot number already exists' });
    res.status(201).json(await Slot.create({ slotNumber, location, vehicleType }));
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// PUT /admin/slots/:id
exports.updateSlot = async (req, res) => {
  try {
    const slot = await Slot.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    res.json(slot);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /admin/slots/:id
exports.deleteSlot = async (req, res) => {
  try {
    if (await Booking.findOne({ slotId: req.params.id, status: 'Active' }))
      return res.status(400).json({ message: 'Cannot delete slot with active bookings' });
    const slot = await Slot.findByIdAndDelete(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    res.json({ message: 'Slot deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
