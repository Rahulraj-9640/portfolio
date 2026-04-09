const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name:     { type: String, required: [true, 'Skill name is required'], trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Tools', 'Other'],
  },
  icon:       { type: String }, // icon name (devicons / simple-icons)
  proficiency: { type: Number, min: 0, max: 100, default: 80 }, // percentage
  order:      { type: Number, default: 0 },
  featured:   { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);
