const express = require('express');
const router = express.Router();
const { uploadImage, deleteImage } = require('../controllers/uploadController');
const { protect, adminOnly } = require('../middleware/auth');
const { uploadGeneral } = require('../config/cloudinary');
router.post('/image', protect, adminOnly, uploadGeneral.single('image'), uploadImage);
router.delete('/image', protect, adminOnly, deleteImage);
module.exports = router;
