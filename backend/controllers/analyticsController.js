const Analytics = require('../models/Analytics');
const Project = require('../models/Project');
const Blog = require('../models/Blog');
const Contact = require('../models/Contact');

// @desc  Track page visit
// @route POST /api/analytics/track
const trackVisit = async (req, res) => {
  try {
    const { page } = req.body;
    const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    await Analytics.findOneAndUpdate(
      { page, date },
      { $inc: { visits: 1 }, $push: { userAgents: req.headers['user-agent']?.substring(0, 100) } },
      { upsert: true, new: true }
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc  Get dashboard stats
// @route GET /api/analytics/stats
const getDashboardStats = async (req, res) => {
  try {
    const [totalVisits, projects, blogs, messages, unreadMessages] = await Promise.all([
      Analytics.aggregate([{ $group: { _id: null, total: { $sum: '$visits' } } }]),
      Project.countDocuments(),
      Blog.countDocuments({ published: true }),
      Contact.countDocuments(),
      Contact.countDocuments({ read: false }),
    ]);

    // Last 7 days visits
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentVisits = await Analytics.aggregate([
      { $match: { date: { $gte: sevenDaysAgo.toISOString().split('T')[0] } } },
      { $group: { _id: '$date', visits: { $sum: '$visits' } } },
      { $sort: { _id: 1 } },
    ]);

    // Top pages
    const topPages = await Analytics.aggregate([
      { $group: { _id: '$page', total: { $sum: '$visits' } } },
      { $sort: { total: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      success: true,
      data: {
        totalVisits: totalVisits[0]?.total || 0,
        projects,
        blogs,
        messages,
        unreadMessages,
        recentVisits,
        topPages,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { trackVisit, getDashboardStats };
