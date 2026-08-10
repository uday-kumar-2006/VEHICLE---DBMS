const mongoose = require('mongoose');

const technicianSchema = new mongoose.Schema({
  technicianName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  specialization: { type: String },
  experience: { type: Number },
  availability: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Technician', technicianSchema);
