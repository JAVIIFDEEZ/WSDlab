import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navStyles = {
  navbar: {
    backgroundColor: '#1a1a2e',
    padding: '0 24px',
    height: '64px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  brand: {
    color: '#4a90e2',
    fontSize: '22px',
    fontWeight: '700',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  link: {
    color: '#ccc',
    textDecoration: 'none',
    fontSize: '15px',
    padding: '6px 12px',
    borderRadius: '6px',
    transition: 'color 0.2s, background 0.2s',
  },
  credits: {
    color: '#f0c040',
    fontSize: '14px',
    fontWeight: '600',
    backgroundColor: 'rgba(240, 192, 64, 0.1)',
    padding: '4px 12px',
    borderRadius: '20px',
    border: '1px solid rgba(240, 192, 64, 0.3)',
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav style={navStyles.navbar}>
      <Link to="/" style={navStyles.brand}>
        ⏰ Time Bank
      </Link>
      <div style={navStyles.navLinks}>
        {user ? (
          <>
            <span style={navStyles.credits}>⭐ {user.time_credits?.toFixed(1) || '0.0'} credits</span>
            <Link to="/profile" style={navStyles.link}>👤 {user.username}</Link>
            <button onClick={handleLogout} style={navStyles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={navStyles.link}>Login</Link>
            <Link to="/register" style={{ ...navStyles.link, backgroundColor: '#4a90e2', color: 'white' }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
