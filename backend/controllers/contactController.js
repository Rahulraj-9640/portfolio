const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () =>
  nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

// Visitor input goes into HTML emails: escape it so nobody can inject markup or links.
const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// @desc  Submit contact form
// @route POST /api/contact
const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const safe = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      subject: escapeHtml(subject),
      message: escapeHtml(message),
    };
    // Header fields must stay on one line
    const plainSubject = String(subject).replace(/[\r\n]+/g, ' ').slice(0, 200);
    const plainName = String(name).replace(/[\r\n]+/g, ' ').slice(0, 100);

    // Save to DB
    const contact = await Contact.create({
      name, email, subject, message,
      ip: req.ip || req.headers['x-forwarded-for'],
    });

    // Send email notification (non-blocking)
    try {
      const transporter = createTransporter();
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO,
        replyTo: email,
        subject: `[Portfolio] ${plainSubject}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <h2 style="color:#6366f1;">New Contact Message</h2>
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px;font-weight:bold;">Name:</td><td>${safe.name}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;">Email:</td><td>${safe.email}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;">Subject:</td><td>${safe.subject}</td></tr>
            </table>
            <div style="margin-top:16px;padding:16px;background:#f9f9f9;border-radius:8px;">
              <p style="margin:0;white-space:pre-wrap;">${safe.message}</p>
            </div>
            <p style="color:#999;font-size:12px;margin-top:16px;">Sent from your portfolio contact form</p>
          </div>
        `,
      });

      // Auto-reply to sender
      await transporter.sendMail({
        from: `"Rahul Kumar" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Thanks for reaching out, ${plainName}!`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <h2 style="color:#6366f1;">Hey ${safe.name}! 👋</h2>
            <p>Thanks for reaching out. I've received your message and will get back to you within 24–48 hours.</p>
            <blockquote style="border-left:4px solid #6366f1;padding-left:16px;color:#555;">${safe.message}</blockquote>
            <p>Best regards,<br/><strong>Rahul Kumar</strong></p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error('Email send error (non-fatal):', emailError.message);
    }

    res.status(201).json({ success: true, message: 'Message sent successfully! I\'ll get back to you soon.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to send message. Please try again.' });
  }
};

// @desc  Get all contacts (Admin)
// @route GET /api/contact
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    const unread = await Contact.countDocuments({ read: false });
    res.json({ success: true, data: contacts, unread });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc  Mark contact as read
// @route PUT /api/contact/:id/read
const markRead = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    if (!contact) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: contact });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc  Delete contact message
// @route DELETE /api/contact/:id
const deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { submitContact, getContacts, markRead, deleteContact };
