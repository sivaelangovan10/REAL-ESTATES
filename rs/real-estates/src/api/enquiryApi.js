import { api, unwrap, cleanParams } from './client';

/** Property, project and general contact enquiries share one endpoint. */
export const createEnquiry = (payload) => unwrap(api.post('/enquiries', payload));
export const getMyEnquiries = (params, signal) =>
  unwrap(api.get('/enquiries/me', { params: cleanParams(params), signal }));
export const subscribeNewsletter = (payload) => unwrap(api.post('/newsletter/subscribe', payload));
