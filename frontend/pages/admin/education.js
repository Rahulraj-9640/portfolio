import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX } from 'react-icons/hi';
import { FaGraduationCap } from 'react-icons/fa';
import AdminLayout from '../../components/admin/AdminLayout';
import { fetchEducation, adminCreateEdu, adminUpdateEdu, adminDeleteEdu } from '../../utils/api';

const EMPTY = { institution:'', degree:'', field:'', grade:'', location:'', startDate:'', endDate:'', current:false, description:'', achievements:'' };

function EduModal({ edu, onClose, onSave }) {
  const [form, setForm] = useState(edu
    ? { ...edu, achievements: edu.achievements?.join('\n') || '', startDate: edu.startDate?.split('T')[0] || '', endDate: edu.endDate?.split('T')[0] || '' }
    : EMPTY);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSave = () => onSave({ ...form, achievements: form.achievements.split('\n').map(a => a.trim()).filter(Boolean) });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg my-8 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-white">{edu?._id ? 'Edit Education' : 'Add Education'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><HiX className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          {[['institution','Institution *'],['degree','Degree *'],['field','Field of Study *'],['grade','Grade (CGPA / %)'],['location','Location']].map(([k,label]) => (
            <div key={k}>
              <label className="block text-sm text-gray-400 mb-1">{label}</label>
              <input value={form[k]} onChange={e => set(k, e.target.value)} className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Start Date</label>
              <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">End Date</label>
              <input type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} disabled={form.current} className="w-full input-field bg-gray-800 border-gray-700 text-white disabled:opacity-40" />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
            <input type="checkbox" checked={form.current} onChange={e => set('current', e.target.checked)} className="accent-primary-500 w-4 h-4" /> Currently studying here
          </label>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Description</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={2} className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Achievements (one per line)</label>
            <textarea value={form.achievements} onChange={e => set('achievements', e.target.value)} rows={3} placeholder="Won National Hackathon 2023&#10;Top 5% of class" className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none font-mono text-sm" />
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

export default function AdminEducation() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(null);
  const { data: education = [], isLoading } = useQuery({ queryKey: ['education'], queryFn: fetchEducation });
  const createMut = useMutation({ mutationFn: adminCreateEdu, onSuccess: () => { qc.invalidateQueries(['education']); toast.success('Added!'); setModal(null); }, onError: e => toast.error(e.response?.data?.message) });
  const updateMut = useMutation({ mutationFn: ({ id, data }) => adminUpdateEdu(id, data), onSuccess: () => { qc.invalidateQueries(['education']); toast.success('Updated!'); setModal(null); }, onError: e => toast.error(e.response?.data?.message) });
  const deleteMut = useMutation({ mutationFn: adminDeleteEdu, onSuccess: () => { qc.invalidateQueries(['education']); toast.success('Deleted'); }, onError: e => toast.error(e.response?.data?.message) });
  const handleSave = form => modal?._id ? updateMut.mutate({ id: modal._id, data: form }) : createMut.mutate(form);

  return (
    <AdminLayout title="Education">
      {modal !== null && <EduModal edu={modal === 'create' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-gray-400 text-sm">{education.length} entries</p>
          <button onClick={() => setModal('create')} className="btn-primary text-sm py-2 px-4"><HiPlus className="w-4 h-4" /> Add Education</button>
        </div>
        {isLoading ? <div className="space-y-3">{[...Array(2)].map((_, i) => <div key={i} className="skeleton h-28 rounded-xl" />)}</div> : (
          <div className="space-y-3">
            {education.map(edu => (
              <div key={edu._id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0">
                      <FaGraduationCap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{edu.degree} in {edu.field}</h3>
                      <p className="text-primary-400 text-sm">{edu.institution}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span>{edu.startDate ? new Date(edu.startDate).getFullYear() : '?'} — {edu.current ? 'Present' : edu.endDate ? new Date(edu.endDate).getFullYear() : '?'}</span>
                        {edu.grade && <span className="text-yellow-400 font-medium">{edu.grade}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => setModal(edu)} className="p-2 text-gray-400 hover:text-primary-400 transition-colors"><HiPencil className="w-4 h-4" /></button>
                    <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(edu._id); }} className="p-2 text-gray-400 hover:text-red-400 transition-colors"><HiTrash className="w-4 h-4" /></button>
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
