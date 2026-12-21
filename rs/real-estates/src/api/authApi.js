import { api, unwrap } from './client';

export const register = (payload) => unwrap(api.post('/auth/register', payload));
export const login = (payload) => unwrap(api.post('/auth/login', payload));
export const logout = () => unwrap(api.post('/auth/logout'));
export const getCurrentUser = (signal) => unwrap(api.get('/auth/me', { signal }));
export const forgotPassword = (payload) => unwrap(api.post('/auth/forgot-password', payload));
export const resetPassword = (token, payload) =>
  unwrap(api.post(`/auth/reset-password/${encodeURIComponent(token)}`, payload));
