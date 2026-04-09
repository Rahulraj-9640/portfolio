const mongoose = require('mongoose');
const slugify = require('slugify');

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: [true, 'Title is required'], trim: true },
  slug:        { type: String, unique: true },
  description: { type: String, required: [true, 'Description is required'] },
  longDescription: { type: String },
  thumbnail:   { type: String }, // Cloudinary URL
  images:      [{ type: String }], // Additional Cloudinary URLs
  techStack:   [{ type: String }],
  category:    {
    type: String,
    enum: ['Web', 'Mobile', 'AI/ML', 'Backend', 'Full Stack', 'Open Source', 'Other'],
    default: 'Full Stack',
  },
  githubUrl:   { type: String },
  liveUrl:     { type: String },
  featured:    { type: Boolean, default: false },
  order:       { type: Number, default: 0 },
  status:      { type: String, enum: ['completed', 'in-progress', 'archived'], default: 'completed' },
  startDate:   { type: Date },
  endDate:     { type: Date },
  views:       { type: Number, default: 0 },
}, { timestamps: true });

// Auto-generate slug
projectSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
