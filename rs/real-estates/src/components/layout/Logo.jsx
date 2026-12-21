import { Link } from 'react-router-dom';

export default function Logo({ className = '' }) {
  return (
    <Link to="/" aria-label="REAL ESTATES, home" className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5 19 16 7l11 12" stroke="#B79A5B" strokeWidth="2" />
        <path d="M9 25h14" stroke="#B79A5B" strokeWidth="2" />
        <path d="M13 25v-6h6v6" stroke="#B79A5B" strokeWidth="2" />
      </svg>
      <span className="font-display text-lg tracking-wordmark">REAL ESTATES</span>
    </Link>
  );
}
