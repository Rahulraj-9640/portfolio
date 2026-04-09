const express = require('express');
const router = express.Router();
const { trackVisit, getDashboardStats } = require('../controllers/analyticsController');
const { protect, adminOnly } = require('../middleware/auth');
router.post('/track', trackVisit);
router.get('/stats', protect, adminOnly, getDashboardStats);
module.exports = router;
