import { api, unwrap, cleanParams } from './client';

export const getProperties = (params, signal) =>
  unwrap(api.get('/properties', { params: cleanParams(params), signal }));

/** Accepts either the Mongo _id or the slug. */
export const getProperty = (idOrSlug, signal) =>
  unwrap(api.get(`/properties/${encodeURIComponent(idOrSlug)}`, { signal }));

// Admin only (enforced by the backend)
export const createProperty = (payload) => unwrap(api.post('/properties', payload));
export const updateProperty = (id, payload) => unwrap(api.put(`/properties/${id}`, payload));
export const deleteProperty = (id) => unwrap(api.delete(`/properties/${id}`));
