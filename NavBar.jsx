import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './NavBar.css';

const NavBar = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <div className="navbar-brand-icon">🏥</div>
          <span>MediSlot</span>
        </Link>

        <button className="navbar-toggle" onClick={toggleMenu}>
          {menuOpen ? '✕' : '☰'}
        </button>

        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className="navbar-link" onClick={closeMenu}>
              Home
            </Link>
          </li>
          {user && (
            <>
              <li>
                <Link to="/book" className="navbar-link" onClick={closeMenu}>
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/my-appointments" className="navbar-link" onClick={closeMenu}>
                  My Appointments
                </Link>
              </li>
              {role === 'doctor' && (
                <li>
                  <Link to="/doctor" className="navbar-link" onClick={closeMenu}>
                    Doctor Panel
                  </Link>
                </li>
              )}
            </>
          )}

          {user && (
            <li className="navbar-user-section">
              <div className="navbar-user-info">
                <span className="navbar-user-name">{user.name}</span>
                <span className="navbar-user-role">{role}</span>
              </div>
              <button className="navbar-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
