import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('portfolio_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally — redirect to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      const isAdminRoute = window.location.pathname.startsWith('/admin');
      if (isAdminRoute && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('portfolio_token');
        localStorage.removeItem('portfolio_user');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

// ─── Public API helpers ───────────────────────────────────────────────────────
export const fetchAbout      = ()            => api.get('/about').then(r => r.data.data);
export const fetchSkills     = ()            => api.get('/skills').then(r => r.data);
export const fetchProjects   = (params = {}) => api.get('/projects', { params }).then(r => r.data);
export const fetchProject    = (slug)        => api.get(`/projects/${slug}`).then(r => r.data.data);
export const fetchExperience = ()            => api.get('/experience').then(r => r.data.data);
export const fetchEducation  = ()            => api.get('/education').then(r => r.data.data);
export const fetchBlogs      = (params = {}) => api.get('/blog', { params }).then(r => r.data);
export const fetchBlog       = (slug)        => api.get(`/blog/${slug}`).then(r => r.data.data);
export const submitContact   = (data)        => api.post('/contact', data).then(r => r.data);
export const trackPage       = (page)        => api.post('/analytics/track', { page }).catch(() => {});

// ─── Admin API helpers ────────────────────────────────────────────────────────
export const adminLogin          = (data)        => api.post('/auth/login', data).then(r => r.data);
export const adminGetMe          = ()            => api.get('/auth/me').then(r => r.data.user);
export const adminGetStats       = ()            => api.get('/analytics/stats').then(r => r.data.data);

export const adminGetContacts    = ()            => api.get('/contact').then(r => r.data);
export const adminMarkRead       = (id)          => api.put(`/contact/${id}/read`).then(r => r.data);
export const adminDeleteContact  = (id)          => api.delete(`/contact/${id}`).then(r => r.data);

export const adminCreateSkill    = (data)        => api.post('/skills', data).then(r => r.data);
export const adminUpdateSkill    = (id, data)    => api.put(`/skills/${id}`, data).then(r => r.data);
export const adminDeleteSkill    = (id)          => api.delete(`/skills/${id}`).then(r => r.data);

export const adminCreateProject  = (data)        => api.post('/projects', data).then(r => r.data);
export const adminUpdateProject  = (id, data)    => api.put(`/projects/${id}`, data).then(r => r.data);
export const adminDeleteProject  = (id)          => api.delete(`/projects/${id}`).then(r => r.data);

export const adminCreateExp      = (data)        => api.post('/experience', data).then(r => r.data);
export const adminUpdateExp      = (id, data)    => api.put(`/experience/${id}`, data).then(r => r.data);
export const adminDeleteExp      = (id)          => api.delete(`/experience/${id}`).then(r => r.data);

export const adminCreateEdu      = (data)        => api.post('/education', data).then(r => r.data);
export const adminUpdateEdu      = (id, data)    => api.put(`/education/${id}`, data).then(r => r.data);
export const adminDeleteEdu      = (id)          => api.delete(`/education/${id}`).then(r => r.data);

export const adminCreateBlog     = (data)        => api.post('/blog', data).then(r => r.data);
export const adminUpdateBlog     = (id, data)    => api.put(`/blog/${id}`, data).then(r => r.data);
export const adminDeleteBlog     = (id)          => api.delete(`/blog/${id}`).then(r => r.data);

export const adminUpdateAbout    = (data)        => api.put('/about', data).then(r => r.data);

export const adminUploadImage    = (formData)    => api.post('/upload/image', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
}).then(r => r.data);

export const adminUploadResume   = (formData, onProgress) => api.post('/upload/resume', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
  onUploadProgress: (e) => onProgress?.(e.total ? Math.round((e.loaded / e.total) * 100) : 0),
}).then(r => r.data);
export const adminDeleteResume   = ()            => api.delete('/upload/resume').then(r => r.data);

export default api;
