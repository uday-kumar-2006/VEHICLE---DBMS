const mongoose = require('mongoose');
const invoiceSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', default: null },
  items: [{ description: { type: String, required: true }, quantity: { type: Number, min: 1, required: true }, unitPrice: { type: Number, min: 0, required: true }, type: { type: String, enum: ['service','part','other'], default: 'service' } }],
  subtotal: { type: Number, min: 0, default: 0 },
  tax: { type: Number, min: 0, default: 0 },
  total: { type: Number, min: 0, default: 0 },
  status: { type: String, enum: ['Draft','Issued','Paid','Cancelled'], default: 'Draft', index: true },
  dueDate: Date,
  paidAt: Date
}, { timestamps: true });
invoiceSchema.pre('validate', function(next) {
  this.subtotal = this.items.reduce((sum, i) => sum + (Number(i.quantity) * Number(i.unitPrice)), 0);
  this.total = this.subtotal + Number(this.tax || 0);
  next();
});
module.exports = mongoose.model('Invoice', invoiceSchema);
