
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ADMIN_NAV, USER_NAV } from '../../content/site';

export default function PanelLayout({ kind }) {
  const { user } = useAuth();
  const isAdmin = kind === 'admin';
  const nav = isAdmin ? ADMIN_NAV : USER_NAV;
  const firstName = user?.name?.split(' ')[0];

  return (
    <div className="container-x w-full min-w-0 max-w-full py-8 md:py-14">
      <div className="grid w-full min-w-0 grid-cols-1 gap-7 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">

        {/* Sidebar / Mobile Navigation */}
        <aside className="w-full min-w-0">
          <p className="font-display text-2xl md:text-3xl">
            {isAdmin ? 'Admin' : `Hello, ${firstName}`}
          </p>

          <nav
            aria-label={isAdmin ? 'Admin sections' : 'Account sections'}
            className="mt-5 w-full min-w-0 max-w-full overflow-x-auto lg:mt-6 lg:overflow-visible"
          >
            <ul className="flex w-max min-w-full gap-1 lg:w-full lg:flex-col">
              {nav.map((item) => (
                <li key={item.to} className="shrink-0 lg:w-full">
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors lg:border-b-0 lg:border-l-2 ${
                        isActive
                          ? 'border-gold font-medium text-ink'
                          : 'border-transparent text-stone hover:text-ink'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Page Content */}
        <main className="w-full min-w-0 max-w-full">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
