import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | REAL ESTATES` : 'REAL ESTATES | Luxury residences and developments';
  }, [title]);
}
