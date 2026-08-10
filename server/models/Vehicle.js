const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: { type: String, required: true },
  registrationNumber: { type: String, required: true, unique: true },
  vehicleType: { type: String, required: true },
  manufacturer: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  color: { type: String, required: true },
  fuelType: { type: String, required: true },
  ownerName: { type: String, required: true },
  ownerPhone: { type: String, required: true },
  ownerEmail: { type: String },
  address: { type: String },
  insuranceNumber: { type: String },
  insuranceExpiry: { type: Date },
  pollutionCertificateNumber: { type: String },
  pollutionCertificateExpiry: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
