import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Leaf, ChevronDown, User, LogOut, LayoutDashboard } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { isAuthenticated, user, logout, getDashboardPath } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', href: '/#hero' },
    { label: 'About', href: '/#about' },
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <header className={`navbar ${scrolled || !isHomePage ? 'navbar--solid' : 'navbar--transparent'}`}>
      <div className="navbar__container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">
            <Leaf size={20} />
          </div>
          <span className="navbar__logo-text">
            Agri<span>Chain</span>
          </span>
        </Link>

        {/* Desktop nav links — only on home page */}
        {isHomePage && (
          <nav className="navbar__links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {/* Auth buttons */}
        <div className="navbar__actions">
          {isAuthenticated ? (
            <div className="navbar__user-menu">
              <button
                className="navbar__user-btn"
                onClick={() => setDropdownOpen((p) => !p)}
              >
                <div className="navbar__avatar">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="navbar__user-name">{user?.name?.split(' ')[0]}</span>
                <ChevronDown size={14} />
              </button>

              {dropdownOpen && (
                <div className="navbar__dropdown">
                  <Link to={getDashboardPath()} className="navbar__dropdown-item">
                    <LayoutDashboard size={15} />
                    Dashboard
                  </Link>
                  <Link to={`${getDashboardPath().split('/')[1]}/profile`} className="navbar__dropdown-item">
                    <User size={15} />
                    Profile
                  </Link>
                  <hr className="navbar__dropdown-divider" />
                  <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={handleLogout}>
                    <LogOut size={15} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn--ghost btn--sm">
                Login
              </Link>
              <Link to="/register" className="btn btn--primary btn--sm">
                Register
              </Link>
            </>
          )}

          {/* Mobile hamburger */}
          <button className="navbar__hamburger" onClick={() => setMenuOpen((p) => !p)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          {isHomePage &&
            navLinks.map((link) => (
              <a key={link.label} href={link.href} className="navbar__mobile-link">
                {link.label}
              </a>
            ))}
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="navbar__mobile-link">Login</Link>
              <Link to="/register" className="navbar__mobile-link navbar__mobile-link--accent">Register</Link>
            </>
          ) : (
            <>
              <Link to={getDashboardPath()} className="navbar__mobile-link">Dashboard</Link>
              <button className="navbar__mobile-link navbar__mobile-link--danger" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
