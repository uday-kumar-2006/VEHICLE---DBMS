const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  serviceType: { type: String, required: true },
  serviceDate: { type: Date, required: true },
  description: { type: String },
  cost: { type: Number, required: true, min: 0 },
  technician: { type: mongoose.Schema.Types.ObjectId, ref: 'Technician' },
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
