require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const path     = require('path');
const connectDB = require('./server/config/db');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/auth',    require('./server/routes/authRoutes'));
app.use('/slots',   require('./server/routes/slotRoutes'));
app.use('/bookings',require('./server/routes/bookingRoutes'));
app.use('/admin',   require('./server/routes/adminRoutes'));
app.use('/users',   require('./server/routes/userRoutes'));

// Serve frontend pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public/pages/login.html')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public/pages/login.html')));

// Global error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running → http://localhost:${PORT}`));
});
