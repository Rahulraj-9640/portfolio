const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
  name:       { type: String, required: true, default: 'Rahul Kumar' },
  title:      { type: String, required: true, default: 'Full Stack Developer' },
  tagline:    { type: String, default: 'Building digital experiences that matter' },
  bio:        { type: String, required: true },
  bio2:       { type: String }, // Second paragraph
  email:      { type: String },
  phone:      { type: String },
  location:   { type: String, default: 'India' },
  avatar:     { type: String }, // Cloudinary URL
  resumeUrl:  { type: String }, // Cloudinary URL for resume PDF
  yearsOfExp: { type: Number, default: 2 },
  projectsDone: { type: Number, default: 20 },
  happyClients: { type: Number, default: 15 },
  social: {
    github:    { type: String },
    linkedin:  { type: String },
    twitter:   { type: String },
    instagram: { type: String },
    leetcode:  { type: String },
    portfolio: { type: String },
  },
  seo: {
    metaTitle:       { type: String },
    metaDescription: { type: String },
    keywords:        [{ type: String }],
    ogImage:         { type: String },
  },
}, { timestamps: true });

module.exports = mongoose.model('About', aboutSchema);
