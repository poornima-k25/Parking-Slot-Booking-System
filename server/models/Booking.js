const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  slotId:        { type: mongoose.Schema.Types.ObjectId, ref: 'Slot', required: true },
  vehicleNumber: { type: String, required: true, uppercase: true },
  startTime:     { type: Date, required: true },
  endTime:       { type: Date, required: true },
  totalCost:     { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ['Paid', 'Unpaid'], default: 'Unpaid' },
  status:        { type: String, enum: ['Active', 'Cancelled', 'Completed'], default: 'Active' },
}, { timestamps: true });

// Auto-calculate cost before saving
bookingSchema.pre('save', function (next) {
  if (this.isNew || this.isModified('startTime') || this.isModified('endTime')) {
    const hours = (this.endTime - this.startTime) / 3600000;
    this.totalCost = Math.round(hours * (Number(process.env.RATE_PER_HOUR) || 50) * 100) / 100;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
