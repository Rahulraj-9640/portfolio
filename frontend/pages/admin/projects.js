import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX, HiExternalLink } from 'react-icons/hi';
import { FaGithub, FaStar } from 'react-icons/fa';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  fetchProjects, adminCreateProject, adminUpdateProject, adminDeleteProject,
} from '../../utils/api';

const CATEGORIES = ['Web', 'Mobile', 'AI/ML', 'Backend', 'Full Stack', 'Open Source', 'Other'];
const STATUSES   = ['completed', 'in-progress', 'archived'];
const EMPTY = {
  title: '', description: '', longDescription: '', techStack: '',
  category: 'Full Stack', githubUrl: '', liveUrl: '',
  featured: false, status: 'completed', order: 0,
};

function ProjectModal({ project, onClose, onSave }) {
  const [form, setForm] = useState(
    project
      ? { ...project, techStack: project.techStack?.join(', ') || '' }
      : EMPTY
  );
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    onSave({ ...form, techStack: form.techStack.split(',').map(t => t.trim()).filter(Boolean) });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-2xl my-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">{project?._id ? 'Edit Project' : 'Add Project'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><HiX className="w-5 h-5" /></button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-400 mb-1">Title *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)}
              placeholder="My Awesome Project" className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-400 mb-1">Short Description *</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)}
              rows={2} placeholder="What does this project do?" className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-400 mb-1">Long Description</label>
            <textarea value={form.longDescription} onChange={e => set('longDescription', e.target.value)}
              rows={3} placeholder="Detailed project description..." className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Category</label>
            <select value={form.category} onChange={e => set('category', e.target.value)}
              className="w-full input-field bg-gray-800 border-gray-700 text-white">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)}
              className="w-full input-field bg-gray-800 border-gray-700 text-white">
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">GitHub URL</label>
            <input value={form.githubUrl} onChange={e => set('githubUrl', e.target.value)}
              placeholder="https://github.com/..." className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Live URL</label>
            <input value={form.liveUrl} onChange={e => set('liveUrl', e.target.value)}
              placeholder="https://..." className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Thumbnail URL (Cloudinary)</label>
            <input value={form.thumbnail || ''} onChange={e => set('thumbnail', e.target.value)}
              placeholder="https://res.cloudinary.com/..." className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Order</label>
            <input type="number" value={form.order} onChange={e => set('order', Number(e.target.value))}
              className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-400 mb-1">Tech Stack (comma-separated)</label>
            <input value={form.techStack} onChange={e => set('techStack', e.target.value)}
              placeholder="React, Node.js, MongoDB, Tailwind CSS" className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="featured" checked={form.featured}
              onChange={e => set('featured', e.target.checked)} className="accent-primary-500 w-4 h-4" />
            <label htmlFor="featured" className="text-sm text-gray-300">Featured project</label>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors">Cancel</button>
          <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl gradient-bg text-white font-semibold hover:opacity-90">Save Project</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminProjects() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(null);
  const [page, setPage]   = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-projects', page],
    queryFn: () => fetchProjects({ page, limit: 10 }),
  });
  const projects = data?.data || [];

  const createMut = useMutation({
    mutationFn: adminCreateProject,
    onSuccess: () => { qc.invalidateQueries(['admin-projects']); toast.success('Project created!'); setModal(null); },
    onError: err => toast.error(err.response?.data?.message || 'Error'),
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => adminUpdateProject(id, data),
    onSuccess: () => { qc.invalidateQueries(['admin-projects']); toast.success('Project updated!'); setModal(null); },
    onError: err => toast.error(err.response?.data?.message || 'Error'),
  });
  const deleteMut = useMutation({
    mutationFn: adminDeleteProject,
    onSuccess: () => { qc.invalidateQueries(['admin-projects']); toast.success('Project deleted'); },
    onError: err => toast.error(err.response?.data?.message || 'Error'),
  });

  const handleSave = (form) => {
    if (modal?._id) updateMut.mutate({ id: modal._id, data: form });
    else createMut.mutate(form);
  };

  return (
    <AdminLayout title="Projects">
      {modal !== null && (
        <ProjectModal project={modal === 'create' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-gray-400 text-sm">{data?.total || 0} projects</p>
          <button onClick={() => setModal('create')} className="btn-primary text-sm py-2 px-4">
            <HiPlus className="w-4 h-4" /> Add Project
          </button>
        </div>

        {isLoading ? (
          <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}</div>
        ) : (
          <div className="space-y-3">
            {projects.map(project => (
              <div key={project._id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white text-sm">{project.title}</h3>
                    {project.featured && <FaStar className="w-3.5 h-3.5 text-yellow-400" />}
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      project.status === 'completed' ? 'bg-green-900/40 text-green-400' :
                      project.status === 'in-progress' ? 'bg-yellow-900/40 text-yellow-400' : 'bg-gray-700 text-gray-400'
                    }`}>{project.status}</span>
                    <span className="px-2 py-0.5 text-xs rounded-full bg-primary-900/30 text-primary-400">{project.category}</span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-1 mb-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack?.slice(0, 5).map(t => (
                      <span key={t} className="px-1.5 py-0.5 text-xs bg-gray-800 text-gray-400 rounded">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      className="p-1.5 text-gray-400 hover:text-white transition-colors"><FaGithub className="w-4 h-4" /></a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                      className="p-1.5 text-gray-400 hover:text-white transition-colors"><HiExternalLink className="w-4 h-4" /></a>
                  )}
                  <button onClick={() => setModal(project)} className="p-1.5 text-gray-400 hover:text-primary-400 transition-colors">
                    <HiPencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(project._id); }}
                    className="p-1.5 text-gray-400 hover:text-red-400 transition-colors">
                    <HiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {data?.pages > 1 && (
          <div className="flex justify-center gap-2 pt-4">
            {[...Array(data.pages)].map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                  page === i + 1 ? 'gradient-bg text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}>{i + 1}</button>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
