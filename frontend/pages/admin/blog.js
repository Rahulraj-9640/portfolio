import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX, HiEye } from 'react-icons/hi';
import { FaGlobe, FaLock } from 'react-icons/fa';
import AdminLayout from '../../components/admin/AdminLayout';
import { fetchBlogs, adminCreateBlog, adminUpdateBlog, adminDeleteBlog } from '../../utils/api';

const EMPTY = { title:'', excerpt:'', content:'', thumbnail:'', tags:'', category:'General', published:false, featured:false };

function BlogModal({ post, onClose, onSave }) {
  const [form, setForm] = useState(post
    ? { ...post, tags: post.tags?.join(', ') || '' }
    : EMPTY);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSave = () => onSave({ ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-2xl my-8 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-white">{post?._id ? 'Edit Post' : 'New Blog Post'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><HiX className="w-5 h-5" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Title *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Excerpt * (max 300 chars)</label>
            <textarea value={form.excerpt} onChange={e => set('excerpt', e.target.value)} rows={2} maxLength={300} className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none" />
            <p className="text-xs text-gray-600 mt-1 text-right">{form.excerpt.length}/300</p>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Content * (Markdown supported)</label>
            <textarea value={form.content} onChange={e => set('content', e.target.value)} rows={10} placeholder="# My Article&#10;&#10;Write your content here in **Markdown**..." className="w-full input-field bg-gray-800 border-gray-700 text-white resize-none font-mono text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Category</label>
              <input value={form.category} onChange={e => set('category', e.target.value)} placeholder="General" className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Thumbnail URL</label>
              <input value={form.thumbnail} onChange={e => set('thumbnail', e.target.value)} placeholder="https://..." className="w-full input-field bg-gray-800 border-gray-700 text-white" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Tags (comma-separated)</label>
            <input value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="React, JavaScript, Tutorial" className="w-full input-field bg-gray-800 border-gray-700 text-white" />
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={e => set('published', e.target.checked)} className="accent-primary-500 w-4 h-4" /> Published
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} className="accent-primary-500 w-4 h-4" /> Featured
            </label>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors">Cancel</button>
          <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl gradient-bg text-white font-semibold">Save Post</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminBlog() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(null);
  const { data, isLoading } = useQuery({ queryKey: ['admin-blogs'], queryFn: () => fetchBlogs({ limit: 50 }) });
  const posts = data?.data || [];
  const createMut = useMutation({ mutationFn: adminCreateBlog, onSuccess: () => { qc.invalidateQueries(['admin-blogs']); toast.success('Post created!'); setModal(null); }, onError: e => toast.error(e.response?.data?.message) });
  const updateMut = useMutation({ mutationFn: ({ id, data }) => adminUpdateBlog(id, data), onSuccess: () => { qc.invalidateQueries(['admin-blogs']); toast.success('Post updated!'); setModal(null); }, onError: e => toast.error(e.response?.data?.message) });
  const deleteMut = useMutation({ mutationFn: adminDeleteBlog, onSuccess: () => { qc.invalidateQueries(['admin-blogs']); toast.success('Post deleted'); }, onError: e => toast.error(e.response?.data?.message) });
  const handleSave = form => modal?._id ? updateMut.mutate({ id: modal._id, data: form }) : createMut.mutate(form);

  return (
    <AdminLayout title="Blog">
      {modal !== null && <BlogModal post={modal === 'create' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-gray-400 text-sm">{posts.length} posts</p>
          <button onClick={() => setModal('create')} className="btn-primary text-sm py-2 px-4"><HiPlus className="w-4 h-4" /> New Post</button>
        </div>
        {isLoading ? <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}</div> : (
          <div className="space-y-3">
            {posts.map(post => (
              <div key={post._id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-white truncate">{post.title}</h3>
                    {post.published
                      ? <FaGlobe className="w-3 h-3 text-green-400 flex-shrink-0" title="Published" />
                      : <FaLock className="w-3 h-3 text-gray-500 flex-shrink-0" title="Draft" />
                    }
                    {post.featured && <span className="text-xs px-1.5 py-0.5 bg-yellow-900/30 text-yellow-400 rounded">Featured</span>}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{post.readTime} min read</span>
                    <span>·</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><HiEye className="w-3 h-3" />{post.views}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => setModal(post)} className="p-2 text-gray-400 hover:text-primary-400 transition-colors"><HiPencil className="w-4 h-4" /></button>
                  <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(post._id); }} className="p-2 text-gray-400 hover:text-red-400 transition-colors"><HiTrash className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
