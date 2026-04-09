import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { HiPaperAirplane } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { submitContact, trackPage } from '../../utils/api';
import SectionWrapper from '../common/SectionWrapper';

export default function Contact({ about }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContact(form);
      toast.success("Message sent! I'll get back to you soon 🚀");
      setForm({ name: '', email: '', subject: '', message: '' });
      trackPage('contact');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: FaEnvelope, label: 'Email', value: about?.email || 'rahul@rahulkumar.dev', href: `mailto:${about?.email}` },
    { icon: FaMapMarkerAlt, label: 'Location', value: about?.location || 'India', href: null },
  ];

  const socials = [
    { icon: FaGithub,   href: about?.social?.github,   label: 'GitHub' },
    { icon: FaLinkedin, href: about?.social?.linkedin,  label: 'LinkedIn' },
    { icon: FaTwitter,  href: about?.social?.twitter,   label: 'Twitter' },
  ].filter(s => s.href);

  return (
    <SectionWrapper id="contact">
      <div className="container-custom">
        <h2 className="section-title">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="section-subtitle">
          Have a project in mind or want to collaborate? I'd love to hear from you!
        </p>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Let's talk</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                I'm currently open to freelance projects and full-time opportunities. Drop me a message and I'll respond within 24–48 hours.
              </p>
            </div>

            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center shadow-lg shadow-primary-500/20 flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold text-gray-900 dark:text-white hover:text-primary-500 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-gray-900 dark:text-white">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Socials */}
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Find me on</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:gradient-bg hover:text-white transition-all duration-200 group"
                  >
                    <Icon className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3 card p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Rahul Kumar" required className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="rahul@example.com" required className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Subject
              </label>
              <input
                type="text" name="subject" value={form.subject} onChange={handleChange}
                placeholder="Let's build something together!" required className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Message
              </label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                rows={5} placeholder="Tell me about your project..." required
                className="input-field resize-none"
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full justify-center text-base py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <HiPaperAirplane className="w-4 h-4 rotate-90" />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </SectionWrapper>
  );
}
