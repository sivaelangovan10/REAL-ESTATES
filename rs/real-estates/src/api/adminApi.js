import { api, unwrap, cleanParams } from './client';

export const getStats = (signal) => unwrap(api.get('/admin/stats', { signal }));

export const getEnquiries = (params, signal) =>
  unwrap(api.get('/admin/enquiries', { params: cleanParams(params), signal }));
export const updateEnquiryStatus = (id, status) => unwrap(api.patch(`/admin/enquiries/${id}`, { status }));
export const deleteEnquiry = (id) => unwrap(api.delete(`/admin/enquiries/${id}`));

export const getBookings = (params, signal) =>
  unwrap(api.get('/admin/bookings', { params: cleanParams(params), signal }));
export const updateBookingStatus = (id, status) => unwrap(api.patch(`/admin/bookings/${id}`, { status }));

export const getUsers = (params, signal) =>
  unwrap(api.get('/admin/users', { params: cleanParams(params), signal }));
export const updateUserRole = (id, role) => unwrap(api.patch(`/admin/users/${id}`, { role }));
export const deleteUser = (id) => unwrap(api.delete(`/admin/users/${id}`));
