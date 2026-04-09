const Education = require('../models/Education');

const getEducation = async (req, res) => {
  try {
    const education = await Education.find().sort({ current: -1, startDate: -1 });
    res.json({ success: true, data: education });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createEducation = async (req, res) => {
  try {
    const edu = await Education.create(req.body);
    res.status(201).json({ success: true, data: edu });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const updateEducation = async (req, res) => {
  try {
    const edu = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!edu) return res.status(404).json({ success: false, message: 'Education not found' });
    res.json({ success: true, data: edu });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const deleteEducation = async (req, res) => {
  try {
    const edu = await Education.findByIdAndDelete(req.params.id);
    if (!edu) return res.status(404).json({ success: false, message: 'Education not found' });
    res.json({ success: true, message: 'Education deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getEducation, createEducation, updateEducation, deleteEducation };
