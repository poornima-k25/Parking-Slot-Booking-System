require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const User     = require('../models/User');
const Slot     = require('../models/Slot');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected for seeding...');

  // Admin user
  if (!(await User.findOne({ username: 'admin' }))) {
    await User.create({
      username: 'admin',
      email: 'admin@parking.com',
      password: await bcrypt.hash('admin123', 10),
      role: 'admin',
    });
    console.log('Admin seeded  →  admin / admin123');
  }

  // Demo user
  if (!(await User.findOne({ username: 'user1' }))) {
    await User.create({
      username: 'user1',
      email: 'user1@parking.com',
      password: await bcrypt.hash('user123', 10),
      role: 'user',
    });
    console.log('User seeded   →  user1 / user123');
  }

  // Sample slots
  if ((await Slot.countDocuments()) === 0) {
    const slots = [
      { slotNumber: 'A1', location: 'Zone A', vehicleType: 'Car' },
      { slotNumber: 'A2', location: 'Zone A', vehicleType: 'Car' },
      { slotNumber: 'A3', location: 'Zone A', vehicleType: 'Car' },
      { slotNumber: 'A4', location: 'Zone A', vehicleType: 'Bike' },
      { slotNumber: 'A5', location: 'Zone A', vehicleType: 'Bike' },
      { slotNumber: 'B1', location: 'Zone B', vehicleType: 'Car' },
      { slotNumber: 'B2', location: 'Zone B', vehicleType: 'Car' },
      { slotNumber: 'B3', location: 'Zone B', vehicleType: 'Car' },
      { slotNumber: 'B4', location: 'Zone B', vehicleType: 'Bike' },
      { slotNumber: 'B5', location: 'Zone B', vehicleType: 'Bike' },
      { slotNumber: 'C1', location: 'Zone C', vehicleType: 'Car' },
      { slotNumber: 'C2', location: 'Zone C', vehicleType: 'Car' },
      { slotNumber: 'C3', location: 'Zone C', vehicleType: 'Bike' },
      { slotNumber: 'C4', location: 'Zone C', vehicleType: 'Bike' },
      { slotNumber: 'C5', location: 'Zone C', vehicleType: 'Bike' },
    ];
    await Slot.insertMany(slots);
    console.log('15 slots seeded');
  }

  await mongoose.disconnect();
  console.log('Seeding complete.');
}

seed().catch(err => { console.error(err); process.exit(1); });
