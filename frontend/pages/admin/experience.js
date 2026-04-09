import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX } from 'react-icons/hi';
import AdminLayout from '../../components/admin/AdminLayout';
import { fetchExperience, adminCreateExp, adminUpdateExp, adminDeleteExp } from '../../utils/api';

const TYPES   = ['Full-time','Part-time','Internship','Freelance','Contract'];
const EMPTY   = { company:'', role:'', type:'Internship', location:'', remote:false, startDate:'', endDate:'', current:false, description:'', points:'', techStack:'' };

function ExpModal({ exp, onClose, onSave }) {
  const [form, setForm] = useState(exp
    ? { ...exp, points: exp.points?.join('\n') || '', techStack: exp.techStack?.join(', ') || '',
        startDate: exp.startDate?.split('T')[0] || '', endDate: exp.endDate?.split('T')[0] || '' }
    : EMPTY);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => onSave({
    ...form,
    points: form.points.split('\n').map(p => p.trim()).filter(Boolean),
    techStack: form.techStack.split(',').map(t => t.trim()).filter(Boolean),
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg my-8 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-white">{exp?._id ? 'Edit Experience' : 'Add Experience'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><HiX className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          {[['company','Company *'],['role','Role / Title *']].map(([k,label]) => (
            <div key={k}>
              <label className="block text-sm text-gray-400 mb-1">{label}</label>
              <input value={form[k]} onChange={e => set(k, e.target.value)} className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Type</label>
              <select value={form.type} onChange={e => set('type', e.target.value)} className="w-full input-field bg-gray-800 border-gray-700 text-white">
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Location</label>
              <input value={form.location} onChange={e => set('location', e.target.value)} className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Start Date</label>
              <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">End Date</label>
              <input type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} disabled={form.current} className="w-full input-field bg-gray-800 border-gray-700 text-white disabled:opacity-40" />
            </div>
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input type="checkbox" checked={form.current} onChange={e => set('current', e.target.checked)} className="accent-primary-500 w-4 h-4" /> Current role
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input type="checkbox" checked={form.remote} onChange={e => set('remote', e.target.checked)} className="accent-primary-500 w-4 h-4" /> Remote
            </label>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Summary</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={2} className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Bullet Points (one per line)</label>
            <textarea value={form.points} onChange={e => set('points', e.target.value)} rows={4} placeholder="Built REST APIs with Node.js&#10;Improved performance by 30%" className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Tech Stack (comma-separated)</label>
            <input value={form.techStack} onChange={e => set('techStack', e.target.value)} placeholder="React, Node.js, MongoDB" className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors">Cancel</button>
          <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl gradient-bg text-white font-semibold">Save</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminExperience() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(null);
  const { data: experiences = [], isLoading } = useQuery({ queryKey: ['experience'], queryFn: fetchExperience });
  const createMut = useMutation({ mutationFn: adminCreateExp, onSuccess: () => { qc.invalidateQueries(['experience']); toast.success('Added!'); setModal(null); }, onError: e => toast.error(e.response?.data?.message || 'Error') });
  const updateMut = useMutation({ mutationFn: ({ id, data }) => adminUpdateExp(id, data), onSuccess: () => { qc.invalidateQueries(['experience']); toast.success('Updated!'); setModal(null); }, onError: e => toast.error(e.response?.data?.message || 'Error') });
  const deleteMut = useMutation({ mutationFn: adminDeleteExp, onSuccess: () => { qc.invalidateQueries(['experience']); toast.success('Deleted'); }, onError: e => toast.error(e.response?.data?.message || 'Error') });

  const handleSave = form => modal?._id ? updateMut.mutate({ id: modal._id, data: form }) : createMut.mutate(form);

  return (
    <AdminLayout title="Experience">
      {modal !== null && <ExpModal exp={modal === 'create' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-gray-400 text-sm">{experiences.length} entries</p>
          <button onClick={() => setModal('create')} className="btn-primary text-sm py-2 px-4"><HiPlus className="w-4 h-4" /> Add Experience</button>
        </div>
        {isLoading ? <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-28 rounded-xl" />)}</div> : (
          <div className="space-y-3">
            {experiences.map(exp => (
              <div key={exp._id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white">{exp.role}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary-900/30 text-primary-400">{exp.type}</span>
                      {exp.current && <span className="text-xs px-2 py-0.5 rounded-full bg-green-900/30 text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />Current</span>}
                    </div>
                    <p className="text-primary-400 font-medium text-sm mb-1">{exp.company} {exp.location && `· ${exp.location}`}</p>
                    <p className="text-xs text-gray-500">
                      {exp.startDate ? new Date(exp.startDate).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : '?'} — {exp.current ? 'Present' : exp.endDate ? new Date(exp.endDate).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : '?'}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => setModal(exp)} className="p-2 text-gray-400 hover:text-primary-400 transition-colors"><HiPencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(exp._id); }} className="p-2 text-gray-400 hover:text-red-400 transition-colors"><HiTrash className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
