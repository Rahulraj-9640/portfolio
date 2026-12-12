import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiSave, HiUser, HiLink, HiPhotograph, HiUpload, HiDocumentText, HiExternalLink, HiTrash } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import AdminLayout from '../../components/admin/AdminLayout';
import { fetchAbout, adminUpdateAbout, adminUploadResume, adminDeleteResume } from '../../utils/api';

export default function AdminAbout() {
  const qc = useQueryClient();
  const { data: about, isLoading } = useQuery({ queryKey: ['about'], queryFn: fetchAbout });

  const [form, setForm] = useState({
    name: '', title: '', tagline: '', bio: '', bio2: '',
    email: '', phone: '', location: '', avatar: '', resumeUrl: '',
    yearsOfExp: 2, projectsDone: 20, happyClients: 15,
    social: { github: '', linkedin: '', twitter: '', instagram: '', leetcode: '' },
    seo: { metaTitle: '', metaDescription: '', keywords: '' },
  });

  useEffect(() => {
    if (about) {
      setForm({
        name:         about.name || '',
        title:        about.title || '',
        tagline:      about.tagline || '',
        bio:          about.bio || '',
        bio2:         about.bio2 || '',
        email:        about.email || '',
        phone:        about.phone || '',
        location:     about.location || '',
        avatar:       about.avatar || '',
        resumeUrl:    about.resumeUrl || '',
        yearsOfExp:   about.yearsOfExp || 2,
        projectsDone: about.projectsDone || 20,
        happyClients: about.happyClients || 15,
        social: {
          github:    about.social?.github || '',
          linkedin:  about.social?.linkedin || '',
          twitter:   about.social?.twitter || '',
          instagram: about.social?.instagram || '',
          leetcode:  about.social?.leetcode || '',
        },
        seo: {
          metaTitle:       about.seo?.metaTitle || '',
          metaDescription: about.seo?.metaDescription || '',
          keywords:        about.seo?.keywords?.join(', ') || '',
        },
      });
    }
  }, [about]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // ─── Resume upload (PDF -> Cloudinary raw, saved to About right away) ───
  const resumeInput = useRef(null);
  const [resumeBusy, setResumeBusy] = useState(false);
  const [resumeProgress, setResumeProgress] = useState(0);

  const onResumePick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf') return toast.error('Please choose a PDF file');
    if (file.size > 10 * 1024 * 1024) return toast.error('PDF must be 10 MB or smaller');

    const fd = new FormData();
    fd.append('resume', file);
    setResumeBusy(true);
    setResumeProgress(0);
    try {
      const res = await adminUploadResume(fd, setResumeProgress);
      set('resumeUrl', res.url);
      qc.invalidateQueries(['about']);
      toast.success('Resume uploaded and live on the site ✅');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Resume upload failed');
    } finally {
      setResumeBusy(false);
    }
  };

  const onResumeRemove = async () => {
    if (!window.confirm('Remove the resume? The Résumé button will disappear from the site.')) return;
    setResumeBusy(true);
    try {
      await adminDeleteResume();
      set('resumeUrl', '');
      qc.invalidateQueries(['about']);
      toast.success('Resume removed');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not remove resume');
    } finally {
      setResumeBusy(false);
    }
  };
  const setSocial = (k, v) => setForm(f => ({ ...f, social: { ...f.social, [k]: v } }));
  const setSeo = (k, v) => setForm(f => ({ ...f, seo: { ...f.seo, [k]: v } }));

  const updateMut = useMutation({
    mutationFn: () => adminUpdateAbout({
      ...form,
      seo: { ...form.seo, keywords: form.seo.keywords.split(',').map(k => k.trim()).filter(Boolean) },
    }),
    onSuccess: () => { qc.invalidateQueries(['about']); toast.success('About updated successfully! ✅'); },
    onError: err => toast.error(err.response?.data?.message || 'Update failed'),
  });

  if (isLoading) return (
    <AdminLayout title="About">
      <div className="space-y-4">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
    </AdminLayout>
  );

  const inputCls = "w-full input-field bg-gray-800 border-gray-700 text-white placeholder:text-gray-600";
  const labelCls = "block text-sm font-medium text-gray-400 mb-1.5";
  const sectionCls = "bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4";

  return (
    <AdminLayout title="About">
      <div className="space-y-6 max-w-3xl">

        {/* Basic Info */}
        <div className={sectionCls}>
          <div className="flex items-center gap-2 mb-2">
            <HiUser className="w-5 h-5 text-primary-400" />
            <h2 className="text-base font-bold text-white">Basic Information</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Full Name</label>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Rahul Kumar" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Job Title</label>
              <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Full Stack Developer" className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Tagline</label>
              <input value={form.tagline} onChange={e => set('tagline', e.target.value)} placeholder="Building scalable digital experiences..." className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Bio (Paragraph 1)</label>
              <textarea value={form.bio} onChange={e => set('bio', e.target.value)} rows={3} className={`${inputCls} resize-none`} placeholder="I'm a passionate..." />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Bio (Paragraph 2 — optional)</label>
              <textarea value={form.bio2} onChange={e => set('bio2', e.target.value)} rows={3} className={`${inputCls} resize-none`} placeholder="When I'm not coding..." />
            </div>
            <div>
              <label className={labelCls}>Email</label>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="rahul@example.com" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input value={form.location} onChange={e => set('location', e.target.value)} placeholder="India" className={inputCls} />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className={sectionCls}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-primary-400 font-bold text-lg">#</span>
            <h2 className="text-base font-bold text-white">Stats (shown on Hero & About)</h2>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { key: 'yearsOfExp',   label: 'Years of Experience' },
              { key: 'projectsDone', label: 'Projects Done' },
              { key: 'happyClients', label: 'Happy Clients' },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className={labelCls}>{label}</label>
                <input type="number" value={form[key]} onChange={e => set(key, Number(e.target.value))} className={inputCls} />
              </div>
            ))}
          </div>
        </div>

        {/* Media */}
        <div className={sectionCls}>
          <div className="flex items-center gap-2 mb-2">
            <HiPhotograph className="w-5 h-5 text-primary-400" />
            <h2 className="text-base font-bold text-white">Media & Files</h2>
          </div>
          <div>
            <label className={labelCls}>Avatar URL (Cloudinary)</label>
            <input value={form.avatar} onChange={e => set('avatar', e.target.value)} placeholder="https://res.cloudinary.com/..." className={inputCls} />
            {form.avatar && (
              <img src={form.avatar} alt="avatar preview" className="mt-2 w-16 h-16 rounded-full object-cover border-2 border-primary-500" />
            )}
          </div>
          <div>
            <label className={labelCls}>Resume (PDF)</label>
            <input ref={resumeInput} type="file" accept="application/pdf,.pdf" onChange={onResumePick} className="hidden" />
            <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-gray-800 border border-gray-700">
              <HiDocumentText className={`w-8 h-8 shrink-0 ${form.resumeUrl ? 'text-primary-400' : 'text-gray-600'}`} />
              <div className="flex-1 min-w-[160px]">
                <p className="text-sm font-medium text-white">
                  {resumeBusy ? `Uploading… ${resumeProgress}%` : form.resumeUrl ? decodeURIComponent(form.resumeUrl.split('/').pop()) : 'No resume uploaded'}
                </p>
                <p className="text-xs text-gray-500">PDF only, up to 10 MB. Uploading replaces the old one.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => resumeInput.current?.click()} disabled={resumeBusy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold disabled:opacity-60">
                  <HiUpload className="w-4 h-4" /> {form.resumeUrl ? 'Replace PDF' : 'Upload PDF'}
                </button>
                {form.resumeUrl && (
                  <>
                    <a href={form.resumeUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-600 text-gray-200 hover:border-gray-400 text-sm font-semibold">
                      <HiExternalLink className="w-4 h-4" /> View
                    </a>
                    <button type="button" onClick={onResumeRemove} disabled={resumeBusy}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-900 text-red-400 hover:bg-red-950 text-sm font-semibold disabled:opacity-60">
                      <HiTrash className="w-4 h-4" /> Remove
                    </button>
                  </>
                )}
              </div>
            </div>
            {resumeBusy && (
              <div className="mt-2 h-1.5 rounded-full bg-gray-800 overflow-hidden">
                <div className="h-full bg-primary-500 transition-all" style={{ width: `${resumeProgress}%` }} />
              </div>
            )}
            <p className="text-xs text-gray-600 mt-1.5">Saved instantly; the Résumé button shows on the portfolio as soon as a PDF is uploaded.</p>
          </div>
        </div>

        {/* Social Links */}
        <div className={sectionCls}>
          <div className="flex items-center gap-2 mb-2">
            <HiLink className="w-5 h-5 text-primary-400" />
            <h2 className="text-base font-bold text-white">Social Links</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { key: 'github',    label: 'GitHub',    placeholder: 'https://github.com/...' },
              { key: 'linkedin',  label: 'LinkedIn',  placeholder: 'https://linkedin.com/in/...' },
              { key: 'twitter',   label: 'Twitter',   placeholder: 'https://twitter.com/...' },
              { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/...' },
              { key: 'leetcode',  label: 'LeetCode',  placeholder: 'https://leetcode.com/...' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className={labelCls}>{label}</label>
                <input value={form.social[key]} onChange={e => setSocial(key, e.target.value)} placeholder={placeholder} className={inputCls} />
              </div>
            ))}
          </div>
        </div>

        {/* SEO */}
        <div className={sectionCls}>
          <h2 className="text-base font-bold text-white mb-2">SEO Settings</h2>
          <div className="space-y-4">
            <div>
              <label className={labelCls}>Meta Title</label>
              <input value={form.seo.metaTitle} onChange={e => setSeo('metaTitle', e.target.value)} placeholder="Rahul Kumar — Full Stack Developer" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Meta Description</label>
              <textarea value={form.seo.metaDescription} onChange={e => setSeo('metaDescription', e.target.value)} rows={2} className={`${inputCls} resize-none`} placeholder="Full Stack Developer specializing in..." />
            </div>
            <div>
              <label className={labelCls}>Keywords (comma-separated)</label>
              <input value={form.seo.keywords} onChange={e => setSeo('keywords', e.target.value)} placeholder="Full Stack Developer, React, Node.js" className={inputCls} />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={() => updateMut.mutate()}
          disabled={updateMut.isPending}
          className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-60"
        >
          {updateMut.isPending ? (
            <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Saving...</>
          ) : (
            <><HiSave className="w-5 h-5" />Save All Changes</>
          )}
        </button>
      </div>
    </AdminLayout>
  );
}
