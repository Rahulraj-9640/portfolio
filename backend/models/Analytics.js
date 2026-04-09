const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  page:      { type: String, required: true },
  visits:    { type: Number, default: 0 },
  date:      { type: String, required: true }, // YYYY-MM-DD
  userAgents:[{ type: String }],
}, { timestamps: true });

analyticsSchema.index({ page: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Analytics', analyticsSchema);
