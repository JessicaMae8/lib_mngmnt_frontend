import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';
import { useDarkMode } from '../utils/DarkModeContext';
import './Navigation.css';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', roles: ['admin', 'librarian', 'student'] },
    { id: 'dashboard', label: 'Dashboard', roles: ['admin', 'librarian', 'student'] },
    { id: 'books', label: 'Browse Books', roles: ['admin', 'librarian', 'student'] },
    { id: 'search', label: 'Search Books', roles: ['admin', 'librarian', 'student'] },
    { id: 'manage', label: 'Manage Books', roles: ['admin', 'librarian'] },
    { id: 'borrowing', label: 'My Books', roles: ['student'] }
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <nav className={`main-navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <div className="brand-link">
            <img src="/logo192.png" alt="Library System Logo" className="brand-logo" />
            <h3>Library System</h3>
          </div>
        </div>
        <ul className="nav-menu">
          {filteredNavItems.map(item => (
            <li key={item.id}>
              <button
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => setCurrentPage(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="nav-user">
          <button onClick={toggleDarkMode} className="dark-mode-toggle" title="Toggle Dark Mode">
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <span className="user-name">{user.name} ({user.role})</span>
          <button onClick={logout} className="logout-link">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
