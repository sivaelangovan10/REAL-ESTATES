import { api, unwrap, cleanParams } from './client';

export const getProjects = (params, signal) =>
  unwrap(api.get('/projects', { params: cleanParams(params), signal }));

export const getProject = (idOrSlug, signal) =>
  unwrap(api.get(`/projects/${encodeURIComponent(idOrSlug)}`, { signal }));

// Admin only (enforced by the backend)
export const createProject = (payload) => unwrap(api.post('/projects', payload));
export const updateProject = (id, payload) => unwrap(api.put(`/projects/${id}`, payload));
export const deleteProject = (id) => unwrap(api.delete(`/projects/${id}`));

export const uploadProjectImages = async (files) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append('images', file);
  });

  return unwrap(
    api.post('/upload/property-image', formData)
  );
};
