
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  X,
  ArrowUpRight,
} from 'lucide-react';

import Logo from './Logo';
import { NAV_LINKS } from '../../content/site';
import { useAuth } from '../../context/AuthContext';
import { initials } from '../../utils/format';

function UserMenu() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;

    const close = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };

    const escape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', escape);

    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate('/');
  };

  const item =
    'flex w-full items-center gap-3 px-4 py-3 text-sm text-ink hover:bg-sand';

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Account menu"
        aria-expanded={open}
        className="grid h-10 w-10 place-items-center rounded-full border border-current text-sm font-semibold"
      >
        {initials(user?.name) || 'U'}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-60 overflow-hidden border border-line bg-ivory shadow-xl">
          <p className="truncate border-b border-line px-4 py-3 text-xs text-stone">
            {user?.email}
          </p>

          <Link to="/dashboard" onClick={() => setOpen(false)} className={item}>
            <LayoutDashboard size={16} />
            My dashboard
          </Link>

          {isAdmin && (
            <Link to="/admin" onClick={() => setOpen(false)} className={item}>
              <ShieldCheck size={16} />
              Admin panel
            </Link>
          )}

          <button onClick={handleLogout} className={item}>
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

function MobileAccount({ closeMenu }) {
  const { user, isAdmin, isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    closeMenu();
    navigate('/');
  };

  if (isLoading) {
    return <div className="h-12 animate-pulse bg-white/10" />;
  }

  if (isAuthenticated) {
    return (
      <div className="mt-6 border-t border-white/15 pt-5">
        <p className="mb-4 truncate text-xs text-white/50">
          {user?.email}
        </p>

        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/dashboard"
            onClick={closeMenu}
            className="flex min-h-12 items-center justify-center gap-2 border border-white/25 text-sm"
          >
            <LayoutDashboard size={16} />
            Dashboard
          </Link>

          {isAdmin ? (
            <Link
              to="/admin"
              onClick={closeMenu}
              className="flex min-h-12 items-center justify-center gap-2 bg-gold text-sm text-ink"
            >
              <ShieldCheck size={16} />
              Admin panel
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="flex min-h-12 items-center justify-center gap-2 border border-white/25 text-sm"
            >
              <LogOut size={16} />
              Sign out
            </button>
          )}
        </div>

        {isAdmin && (
          <button
            onClick={handleLogout}
            className="mt-4 text-xs text-white/50 underline"
          >
            Sign out
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
      <Link
        to="/login"
        onClick={closeMenu}
        className="flex min-h-12 items-center justify-center border border-white/30 text-sm"
      >
        Sign in
      </Link>

      <Link
        to="/register"
        onClick={closeMenu}
        className="flex min-h-12 items-center justify-center gap-1 bg-gold text-sm text-ink"
      >
        Create account
        <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const { isAuthenticated, isLoading } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 35);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (e) => {
      if (e.key === 'Escape') closeMenu();
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [mobileOpen]);

  const overHero = pathname === '/' && !scrolled && !mobileOpen;

  const linkBase =
    'text-sm tracking-wide transition-colors hover:text-gold';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero
          ? 'bg-gradient-to-b from-black/60 to-transparent text-white'
          : 'border-b border-line bg-ivory/95 text-ink backdrop-blur-md'
      } ${mobileOpen ? 'bg-ink text-ivory' : ''}`}
    >
      {/* HEADER */}
      <div className="container-x flex h-16 items-center justify-between md:h-20">

        <div onClick={closeMenu}>
          <Logo />
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex xl:gap-10"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? 'text-gold' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP ACCOUNT */}
        <div className="hidden items-center gap-5 lg:flex">
          {isLoading ? (
            <span className="h-10 w-24" />
          ) : isAuthenticated ? (
            <UserMenu />
          ) : (
            <>
              <Link to="/login" className={linkBase}>
                Sign in
              </Link>

              <Link
                to="/register"
                className={`border px-5 py-2.5 text-sm transition-colors ${
                  overHero
                    ? 'border-white hover:bg-white hover:text-ink'
                    : 'border-ink hover:bg-ink hover:text-ivory'
                }`}
              >
                Create account
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-current/20 transition-colors hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-8 pt-6 text-ivory shadow-2xl md:px-10 lg:hidden"
          >
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Explore Aurelia
            </p>

            <ul className="divide-y divide-white/10">
              {NAV_LINKS.map((link, index) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex min-h-14 items-center justify-between py-3 font-display text-xl transition-colors ${
                        isActive
                          ? 'text-gold'
                          : 'text-white hover:text-gold'
                      }`
                    }
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-[10px] text-white/35">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {link.label}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-white/40"
                    />
                  </NavLink>
                </li>
              ))}
            </ul>

            <MobileAccount closeMenu={closeMenu} />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
