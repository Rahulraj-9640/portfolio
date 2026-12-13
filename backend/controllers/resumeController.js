const multer = require('multer');
const { cloudinary } = require('../config/cloudinary');
const About = require('../models/About');

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

// Keep the file in memory: it goes straight to Cloudinary, never to the server's disk.
const uploadResumeFile = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'application/pdf') {
      return cb(new Error('Only PDF files are allowed'));
    }
    cb(null, true);
  },
}).single('resume');

// Runs multer and turns its errors (wrong type, too big) into clean 400 responses.
const parseResume = (req, res, next) =>
  uploadResumeFile(req, res, (err) => {
    if (!err) return next();
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'PDF must be 10 MB or smaller' : err.message;
    res.status(400).json({ success: false, message });
  });

// "Rahul Kumar" -> "rahul-kumar-resume.pdf"
const resumeFileName = (name) => {
  const slug = String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug ? `${slug}-` : ''}resume.pdf`;
};

const RESUME_FOLDER = 'portfolio/resume';

// Stored as a "raw" asset: raw files are delivered as-is, so the PDF link works
// even when the account blocks PDF delivery for image-type assets.
const uploadToCloudinary = (buffer, publicId) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'raw',
        public_id: publicId,
        overwrite: true,   // a new upload replaces the old resume
        invalidate: true,  // clear the CDN copy of the old file
      },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    stream.end(buffer);
  });

// @desc  Upload / replace resume PDF
// @route POST /api/upload/resume
const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

    // Check the file really is a PDF, not just named like one
    if (req.file.buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
      return res.status(400).json({ success: false, message: 'That file is not a valid PDF' });
    }

    let about = await About.findOne();
    const publicId = `${RESUME_FOLDER}/${resumeFileName(about?.name)}`;
    const result = await uploadToCloudinary(req.file.buffer, publicId);

    if (!about) about = new About({ name: 'Rahul Kumar', title: 'Full Stack Developer' });
    about.resumeUrl = result.secure_url;
    await about.save();

    res.json({ success: true, url: result.secure_url, bytes: result.bytes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message || 'Resume upload failed' });
  }
};

// @desc  Remove resume PDF
// @route DELETE /api/upload/resume
const deleteResume = async (req, res) => {
  try {
    const about = await About.findOne();
    const url = about?.resumeUrl || '';

    // Only delete from Cloudinary if it is our own raw resume file
    const match = url.match(/\/raw\/upload\/(?:v\d+\/)?(portfolio\/resume\/[^?#]+)$/);
    if (match) {
      await cloudinary.uploader.destroy(decodeURIComponent(match[1]), { resource_type: 'raw', invalidate: true });
    }

    if (about) {
      about.resumeUrl = '';
      await about.save();
    }
    res.json({ success: true, message: 'Resume removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message || 'Could not remove resume' });
  }
};

module.exports = { parseResume, uploadResume, deleteResume };
