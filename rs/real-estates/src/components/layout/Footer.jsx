import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { BRAND, NAV_LINKS } from '../../content/site';

export default function Footer() {
  const heading = 'mb-5 font-display text-xl text-ivory';
  const link = 'text-ivory/70 transition-colors hover:text-gold';

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="text-ivory" />
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/70">
            Residences, villas and penthouses, and the developments behind them. Advice you can rely on from first viewing to handover.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className={heading}>Explore</h2>
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/dashboard" className={link}>
                My account
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className={heading}>Visit or call</h2>
          <address className="space-y-3 not-italic text-ivory/70">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /> {BRAND.address}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="hover:text-gold">
                {BRAND.phone}
              </a>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-gold">
                {BRAND.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-ivory/50 md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} REAL ESTATES. All rights reserved.</p>
          <p>Prices and availability are subject to change without notice.</p>
        </div>
      </div>
    </footer>
  );
}
