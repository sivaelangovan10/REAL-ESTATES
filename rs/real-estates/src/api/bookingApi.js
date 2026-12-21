import { api, unwrap, cleanParams } from './client';

export const createBooking = (payload) => unwrap(api.post('/bookings', payload));
export const getMyBookings = (params, signal) =>
  unwrap(api.get('/bookings/me', { params: cleanParams(params), signal }));
export const cancelBooking = (id) => unwrap(api.patch(`/bookings/${id}/cancel`));
