const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name:    { type: String, required: [true, 'Name is required'], trim: true },
  email:   { type: String, required: [true, 'Email is required'], lowercase: true },
  subject: { type: String, required: [true, 'Subject is required'] },
  message: { type: String, required: [true, 'Message is required'] },
  read:    { type: Boolean, default: false },
  replied: { type: Boolean, default: false },
  ip:      { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);
