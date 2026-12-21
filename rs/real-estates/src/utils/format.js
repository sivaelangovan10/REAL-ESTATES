export function formatPrice(value, currency = 'USD') {
  if (value === null || value === undefined || value === '') return 'Price on request';
  try {
    return new Intl.NumberFormat('en', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
  } catch {
    return `${currency} ${Number(value).toLocaleString('en')}`;
  }
}

export function formatNumber(value) {
  return Number(value ?? 0).toLocaleString('en');
}

export function formatDate(value, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en', options);
}

export function locationLabel(location) {
  if (!location) return '';
  return [location.area, location.city].filter(Boolean).join(', ');
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function titleCase(value = '') {
  return value.charAt(0).toUpperCase() + value.slice(1).replace(/_/g, ' ');
}

export function tomorrowISO() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}
