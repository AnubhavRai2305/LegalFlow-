import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Scale, LogOut, User, LogIn } from 'lucide-react';
import '../../styles/Navbar.css';

const Navbar = () => {
  const { userRole, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="brand-logo">
            <Scale size={20} color="var(--color-primary)" />
          </div>
          <span className="brand-text">LegalFlow AI</span>
        </Link>
        <div className="navbar-actions">
          {userRole ? (
            <div className="navbar-user-info">
              <span className="user-role">
                <User size={16} />
                {userRole === 'senior' ? 'Senior Lawyer' : 'Junior Lawyer'}
              </span>
              <button onClick={handleLogout} className="btn-secondary btn-sm">
                <LogOut size={16} />
                Log Out
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary btn-sm">
              <LogIn size={16} />
              Log In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;