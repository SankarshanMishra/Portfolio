const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  passwordHash: { type: String, select: false }
}, { timestamps: true });

module.exports = mongoose.model('Admin', adminSchema);