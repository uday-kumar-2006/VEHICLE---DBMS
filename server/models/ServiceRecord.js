const mongoose = require('mongoose');
const serviceRecordSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true, index: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', default: null },
  technician: { type: mongoose.Schema.Types.ObjectId, ref: 'Technician', default: null },
  serviceType: { type: String, required: true },
  complaint: String,
  diagnosis: String,
  workPerformed: String,
  partsUsed: [{ part: { type: mongoose.Schema.Types.ObjectId, ref: 'Part' }, quantity: { type: Number, min: 1 } }],
  laborCost: { type: Number, min: 0, default: 0 },
  partsCost: { type: Number, min: 0, default: 0 },
  status: { type: String, enum: ['Open','In Progress','Completed'], default: 'Open', index: true },
  startedAt: Date,
  completedAt: Date,
  notes: String
}, { timestamps: true });
module.exports = mongoose.model('ServiceRecord', serviceRecordSchema);
