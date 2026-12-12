import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { submitContact, trackPage } from '../../utils/api';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const inputClass =
  'w-full min-h-[46px] px-4 rounded-2xl border border-[#D6CCBD] bg-white text-[15px] font-normal text-ink placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand';

// Popup message form. Sends to the existing /api/contact endpoint:
// saved in the database (admin > Messages) and emailed to you.
export function ContactModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const firstField = useRef(null);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => firstField.current?.focus(), 50);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContact(form);
      trackPage('contact');
      setForm(EMPTY);
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4 sm:p-5 font-jakarta text-ink"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto bg-cream rounded-[28px] p-6 sm:p-9 shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white border border-cream-line flex items-center justify-center hover:border-ink"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>

        {sent ? (
          <div className="text-center pt-6 pb-2">
            <div className="w-[72px] h-[72px] mx-auto rounded-full bg-brand flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1C1917" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            </div>
            <h2 id="contact-title" className="mt-5 text-[28px] font-extrabold">Message sent!</h2>
            <p className="mt-2 text-[15px] text-ink-soft">Thanks for reaching out. I'll reply to your email soon.</p>
            <button type="button" onClick={onClose} className="mt-6 inline-flex items-center min-h-[48px] px-7 rounded-full bg-ink text-white font-bold text-[15px]">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="text-sm font-semibold text-ink-soft"><span className="text-brand">●</span> Direct message</p>
            <h2 id="contact-title" className="mt-1.5 text-[32px] font-extrabold tracking-tight">
              Let's <span className="text-brand">talk</span>
            </h2>
            <p className="mt-2 mb-6 text-[15px] text-ink-soft">Goes straight to my inbox. I'll reply to your email.</p>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                Your name
                <input ref={firstField} type="text" name="name" value={form.name} onChange={handleChange} required maxLength={100} placeholder="Rahul Kumar" className={inputClass} />
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                Your email
                <input type="email" name="email" value={form.email} onChange={handleChange} required maxLength={150} placeholder="rahul@example.com" className={inputClass} />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 mt-3.5 text-[13px] font-semibold">
              Subject
              <input type="text" name="subject" value={form.subject} onChange={handleChange} required maxLength={200} placeholder="Job opportunity / Project idea" className={inputClass} />
            </label>
            <label className="flex flex-col gap-1.5 mt-3.5 text-[13px] font-semibold">
              Message
              <textarea name="message" value={form.message} onChange={handleChange} required rows={4} maxLength={5000} placeholder="Tell me a bit about it..." className={`${inputClass} py-3 resize-y`} />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-5 min-h-[52px] rounded-full bg-brand text-ink font-extrabold text-base flex items-center justify-center gap-2 hover:bg-ink hover:text-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending…' : 'Send Message →'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Contact({ about, onTalk }) {
  return (
    <section id="contact" className="max-w-[1100px] mx-auto px-5 sm:px-8 py-24 sm:py-28 scroll-mt-24">
      <div className="bg-brand rounded-[36px] px-7 sm:px-12 py-12 sm:py-14 flex flex-wrap items-center justify-between gap-7">
        <div className="max-w-[560px]">
          <h2 className="text-4xl sm:text-[44px] leading-[1.1] font-extrabold tracking-tight">Have a project or a role in mind?</h2>
          <p className="mt-3 text-[17px]">Drop me a message right here. I usually reply within a day.</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <button type="button" onClick={onTalk} className="inline-flex items-center min-h-[56px] px-8 rounded-full bg-ink text-white font-bold text-base hover:bg-white hover:text-ink transition-colors">
            Send a Message →
          </button>
          {about?.email && (
            <span className="text-sm">
              or email <a href={`mailto:${about.email}`} className="font-bold underline underline-offset-4">{about.email}</a>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
