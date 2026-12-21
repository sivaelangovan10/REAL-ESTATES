export const isEmail = (value = '') => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
export const isPhone = (value = '') => /^\+?[0-9\s()-]{7,18}$/.test(value.trim());

export const required = (value, message) => (String(value ?? '').trim() ? '' : message);

export const emailRule = (value) => {
  if (!String(value ?? '').trim()) return 'Enter your email address.';
  return isEmail(value) ? '' : 'Enter a valid email address, like name@example.com.';
};

export const phoneRule = (value, { optional = false } = {}) => {
  if (!String(value ?? '').trim()) return optional ? '' : 'Enter your phone number.';
  return isPhone(value) ? '' : 'Enter a valid phone number, including country code.';
};

export const passwordRule = (value) => {
  if (!value) return 'Enter a password.';
  if (value.length < 8) return 'Use at least 8 characters.';
  if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) return 'Include at least one letter and one number.';
  return '';
};

export const messageRule = (value, min = 10) => {
  const text = String(value ?? '').trim();
  if (!text) return 'Write a short message.';
  return text.length < min ? `Write at least ${min} characters.` : '';
};
