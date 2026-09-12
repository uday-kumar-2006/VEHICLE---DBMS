const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((origin) => origin.trim()).filter(Boolean)
  : true;

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use('/api/vehicles', require('./routes/vehicleRoutes'));
app.use('/api/customers', require('./routes/customerRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/technicians', require('./routes/technicianRoutes'));

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack || err.message || err);
  const status = Number.isInteger(err.status) ? err.status : 500;
  res.status(status).json({
    message: status === 500 ? 'Internal server error' : err.message,
  });
});

async function startServer() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not configured');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB database: vehicle_database');
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}

startServer().catch((err) => {
  console.error('Server startup error:', err.message);
  process.exit(1);
});

module.exports = app;
