const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  shortDescription: { type: String, required: true, trim: true },
  fullDescription: { type: String, required: true, trim: true },
  tags: [{ type: String, required: true, enum: ['Web', 'ML/Research', 'Systems'] }],
  stack: [{ type: String, trim: true }],
  links: {
    live: { type: String, trim: true },
    repo: { type: String, trim: true },
    caseStudy: { type: String, trim: true }
  },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);