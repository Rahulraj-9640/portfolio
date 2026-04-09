const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  company:     { type: String, required: [true, 'Company name is required'], trim: true },
  role:        { type: String, required: [true, 'Role is required'], trim: true },
  type:        { type: String, enum: ['Full-time', 'Part-time', 'Internship', 'Freelance', 'Contract'], default: 'Full-time' },
  location:    { type: String },
  remote:      { type: Boolean, default: false },
  startDate:   { type: Date, required: true },
  endDate:     { type: Date }, // null = current
  current:     { type: Boolean, default: false },
  description: { type: String },
  points:      [{ type: String }], // bullet points of responsibilities
  techStack:   [{ type: String }],
  companyLogo: { type: String }, // Cloudinary URL
  companyUrl:  { type: String },
  order:       { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);
