const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  institution: { type: String, required: [true, 'Institution is required'], trim: true },
  degree:      { type: String, required: [true, 'Degree is required'] },
  field:       { type: String, required: [true, 'Field of study is required'] },
  grade:       { type: String }, // CGPA / percentage
  startDate:   { type: Date, required: true },
  endDate:     { type: Date },
  current:     { type: Boolean, default: false },
  description: { type: String },
  achievements:[{ type: String }],
  logo:        { type: String }, // Cloudinary URL
  location:    { type: String },
  order:       { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Education', educationSchema);
