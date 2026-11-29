import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { canCreateStall } from '../utils/permissions';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Dark mode state dengan deteksi localStorage atau system preference
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand-wrapper">
          <span className="brand-title">🍱 Katalog Kantin</span>
        </Link>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Daftar Warung
          </NavLink>

          {canCreateStall(user) && (
            <NavLink
              to="/stalls/new"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              + Tambah Warung
            </NavLink>
          )}

          {user?.role === 'admin' && (
           <NavLink
              to="/admin/audit-logs"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
              Audit Log
            </NavLink>
        )}

          {/* Tombol Toggle Dark/Light Mode */}
          <button
            type="button"
            className="btn-icon"
            onClick={toggleTheme}
            title={isDark ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'}
            aria-label="Toggle theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="user-badge">
                <span>{user?.name}</span>
                <span className={`role-pill role-${user?.role}`}>{user?.role}</span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-sm">
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
