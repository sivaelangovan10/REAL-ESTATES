import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL;

if (!baseURL && import.meta.env.DEV) {
  console.warn('VITE_API_URL is not set. Copy .env.example to .env and restart the dev server.');
}

/**
 * Single Axios instance used by every service file.
 * Authentication uses an HttpOnly JWT cookie set by the backend, so the token is
 * never readable from JavaScript. `withCredentials` makes the browser send it.
 */
export const api = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
  headers: { Accept: 'application/json' },
});

export const UNAUTHORIZED_EVENT = 'auth:unauthorized';

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url ?? '';
    const isAuthProbe = url.startsWith('/auth/login') || url.startsWith('/auth/me');
    if (status === 401 && !isAuthProbe) {
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    }
    return Promise.reject(error);
  },
);

/** Returns the response body (the `{ success, data, pagination? }` envelope). */
export const unwrap = (request) => request.then((response) => response.data);

/** Removes empty values so they are not sent as query parameters. */
export function cleanParams(params = {}) {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined),
  );
}

export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (axios.isCancel(error)) return '';
  if (error?.response) return error.response.data?.message || fallback;
  if (error?.code === 'ECONNABORTED') return 'The server took too long to respond. Please try again.';
  if (error?.request) return 'We could not reach the server. Check your connection and try again.';
  return fallback;
}

/** Field-level validation errors: `{ errors: { email: "Email is already registered" } }` */
export function getFieldErrors(error) {
  const errors = error?.response?.data?.errors;
  return errors && typeof errors === 'object' && !Array.isArray(errors) ? errors : {};
}
