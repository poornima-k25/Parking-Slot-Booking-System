const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  slotNumber:  { type: String, required: true, unique: true, uppercase: true },
  location:    { type: String, required: true },
  vehicleType: { type: String, enum: ['Car', 'Bike'], required: true },
  status:      { type: String, enum: ['Available', 'Occupied'], default: 'Available' },
}, { timestamps: true });

module.exports = mongoose.model('Slot', slotSchema);
