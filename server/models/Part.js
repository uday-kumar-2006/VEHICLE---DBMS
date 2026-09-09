const mongoose = require('mongoose');
const partSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  partNumber: { type: String, required: true, unique: true, trim: true, index: true },
  category: String,
  supplier: String,
  unitPrice: { type: Number, min: 0, default: 0 },
  stock: { type: Number, min: 0, default: 0 },
  reorderLevel: { type: Number, min: 0, default: 5 },
  active: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Part', partSchema);
