const mongoose = require('mongoose');
const slugify = require('slugify');

const blogSchema = new mongoose.Schema({
  title:       { type: String, required: [true, 'Title is required'], trim: true },
  slug:        { type: String, unique: true },
  excerpt:     { type: String, required: true, maxlength: 300 },
  content:     { type: String, required: [true, 'Content is required'] },
  thumbnail:   { type: String },
  tags:        [{ type: String }],
  category:    { type: String, default: 'General' },
  published:   { type: Boolean, default: false },
  featured:    { type: Boolean, default: false },
  views:       { type: Number, default: 0 },
  readTime:    { type: Number, default: 5 }, // minutes
  seo: {
    metaTitle:       { type: String },
    metaDescription: { type: String },
    keywords:        [{ type: String }],
  },
}, { timestamps: true });

blogSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  // Auto-calculate read time based on content word count
  if (this.isModified('content')) {
    const wordCount = this.content.split(/\s+/).length;
    this.readTime = Math.ceil(wordCount / 200);
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
