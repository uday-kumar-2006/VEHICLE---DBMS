const mongoose = require('mongoose');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'customer'], default: 'customer', index: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', default: null },
  active: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.methods.setPassword = function(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  this.passwordHash = `${salt}:${hash}`;
};

userSchema.methods.verifyPassword = function(password) {
  const [salt, stored] = (this.passwordHash || '').split(':');
  if (!salt || !stored) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(stored, 'hex'), Buffer.from(derived, 'hex'));
};

module.exports = mongoose.model('User', userSchema);
