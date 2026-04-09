import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX } from 'react-icons/hi';
import AdminLayout from '../../components/admin/AdminLayout';
import { fetchSkills, adminCreateSkill, adminUpdateSkill, adminDeleteSkill } from '../../utils/api';

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Tools', 'Other'];
const EMPTY = { name: '', category: 'Frontend', icon: '', proficiency: 80, featured: false };

function SkillModal({ skill, onClose, onSave }) {
  const [form, setForm] = useState(skill || EMPTY);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">{skill?._id ? 'Edit Skill' : 'Add Skill'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><HiX className="w-5 h-5" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Skill Name *</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="React.js"
              className="w-full input-field bg-gray-800 border-gray-700 text-white" required />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Category *</label>
            <select value={form.category} onChange={e => set('category', e.target.value)}
              className="w-full input-field bg-gray-800 border-gray-700 text-white">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Devicon Name (e.g. react)</label>
            <input value={form.icon} onChange={e => set('icon', e.target.value)} placeholder="react"
              className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            <p className="text-xs text-gray-500 mt-1">Find icons at <a href="https://devicons.github.io/devicon" target="_blank" rel="noopener noreferrer" className="text-primary-400">devicons.github.io</a></p>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Proficiency: {form.proficiency}%</label>
            <input type="range" min="0" max="100" value={form.proficiency}
              onChange={e => set('proficiency', Number(e.target.value))}
              className="w-full accent-primary-500" />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="featured" checked={form.featured}
              onChange={e => set('featured', e.target.checked)} className="accent-primary-500 w-4 h-4" />
            <label htmlFor="featured" className="text-sm text-gray-300">Featured skill</label>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl gradient-bg text-white font-semibold hover:opacity-90">Save</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminSkills() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(null); // null | 'create' | skill object

  const { data, isLoading } = useQuery({ queryKey: ['skills'], queryFn: fetchSkills });
  const skills = data?.data || [];
  const grouped = data?.grouped || {};

  const createMut = useMutation({
    mutationFn: adminCreateSkill,
    onSuccess: () => { qc.invalidateQueries(['skills']); toast.success('Skill added!'); setModal(null); },
    onError: err => toast.error(err.response?.data?.message || 'Error'),
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => adminUpdateSkill(id, data),
    onSuccess: () => { qc.invalidateQueries(['skills']); toast.success('Skill updated!'); setModal(null); },
    onError: err => toast.error(err.response?.data?.message || 'Error'),
  });
  const deleteMut = useMutation({
    mutationFn: adminDeleteSkill,
    onSuccess: () => { qc.invalidateQueries(['skills']); toast.success('Skill deleted'); },
    onError: err => toast.error(err.response?.data?.message || 'Error'),
  });

  const handleSave = (form) => {
    if (modal?._id) updateMut.mutate({ id: modal._id, data: form });
    else createMut.mutate(form);
  };
  const handleDelete = (id) => {
    if (confirm('Delete this skill?')) deleteMut.mutate(id);
  };

  return (
    <AdminLayout title="Skills">
      {(modal !== null) && (
        <SkillModal skill={modal === 'create' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-gray-400 text-sm">{skills.length} skills total</p>
          <button onClick={() => setModal('create')} className="btn-primary text-sm py-2 px-4">
            <HiPlus className="w-4 h-4" /> Add Skill
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[...Array(9)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}
          </div>
        ) : (
          Object.entries(grouped).map(([category, catSkills]) => (
            <div key={category}>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">{category}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {catSkills.map(skill => (
                  <div key={skill._id}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors group">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {skill.icon && <i className={`devicon-${skill.icon}-plain colored text-xl`} />}
                        <div>
                          <p className="text-sm font-semibold text-white">{skill.name}</p>
                          <p className="text-xs text-gray-500">{skill.proficiency}%</p>
                        </div>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setModal(skill)} className="p-1 text-gray-400 hover:text-white">
                          <HiPencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDelete(skill._id)} className="p-1 text-gray-400 hover:text-red-400">
                          <HiTrash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="h-1 bg-gray-800 rounded-full">
                      <div className="h-full rounded-full gradient-bg" style={{ width: `${skill.proficiency}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
