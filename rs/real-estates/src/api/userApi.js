import { api, unwrap, cleanParams } from './client';

export const updateProfile = (payload) => unwrap(api.put('/users/me', payload));
export const changePassword = (payload) => unwrap(api.put('/users/me/password', payload));

// Wishlist: returns the full list of property objects (no pagination)
export const getWishlist = (signal) => unwrap(api.get('/users/me/wishlist', { signal }));
export const addToWishlist = (propertyId) => unwrap(api.post(`/users/me/wishlist/${propertyId}`));
export const removeFromWishlist = (propertyId) => unwrap(api.delete(`/users/me/wishlist/${propertyId}`));

// Saved properties: paginated list of property objects
export const getSaved = (params, signal) =>
  unwrap(api.get('/users/me/saved', { params: cleanParams(params), signal }));
export const saveProperty = (propertyId) => unwrap(api.post(`/users/me/saved/${propertyId}`));
export const unsaveProperty = (propertyId) => unwrap(api.delete(`/users/me/saved/${propertyId}`));
