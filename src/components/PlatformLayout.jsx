import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Home, BriefcaseBusiness, Users, CalendarDays,
  GraduationCap, UserCircle, ShieldCheck, Menu, X
} from 'lucide-react';
import './PlatformLayout.css';

const navigation = [
  { label: 'Business Tools', path: '/platform/tools', icon: BriefcaseBusiness },
  { label: 'NYAMIFY Connect', path: '/platform/connect', icon: Users },
  { label: 'Events', path: '/platform/events', icon: CalendarDays },
  { label: 'AI Learning', path: '/platform/learning', icon: GraduationCap },
  { label: 'My Account', path: '/platform/account', icon: UserCircle },
  { label: 'Admin Dashboard', path: '/platform/admin', icon: ShieldCheck }
];

export default function PlatformLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="platform-shell">
      <aside className={`platform-sidebar ${menuOpen ? 'platform-sidebar-open' : ''}`}>
        <NavLink to="/" className="platform-logo" onClick={() => setMenuOpen(false)}>
          <span className="platform-logo-mark">N</span>
          <span>NYAMIFY<small>DIGITAL INNOVATIONS</small></span>
        </NavLink>

        <div className="platform-nav-label">YOUR WORKSPACE</div>

        <NavLink
          to="/"
          end
          className="platform-nav-link"
          onClick={() => setMenuOpen(false)}
        >
          <Home size={19} /> <span>Home</span>
        </NavLink>

        {navigation.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `platform-nav-link ${isActive ? 'platform-nav-active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div className="platform-sidebar-bottom">
          <span>IMAGINE. CREATE. INNOVATE.</span>
          <small>NYAMIFY DIGITAL INNOVATIONS</small>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="platform-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="platform-main">
        <header className="platform-topbar">
          <button
            className="platform-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div>
            <span className="platform-topbar-title">NYAMIFY WORKSPACE</span>
            <small>One platform. Endless possibilities.</small>
          </div>
          <NavLink to="/platform/account" className="platform-account-link">
            <UserCircle size={21} />
            <span>My Account</span>
          </NavLink>
        </header>

        <div className="platform-page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
