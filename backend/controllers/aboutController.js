const About = require('../models/About');

// @desc  Get about info
// @route GET /api/about
const getAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create({
        name: 'Rahul Kumar',
        title: 'Full Stack Developer',
        bio: 'Passionate full stack developer with expertise in building modern web applications.',
      });
    }
    res.json({ success: true, data: about });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc  Update about info
// @route PUT /api/about
const updateAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create(req.body);
    } else {
      about = await About.findByIdAndUpdate(about._id, req.body, { new: true, runValidators: true });
    }
    res.json({ success: true, data: about });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { getAbout, updateAbout };
