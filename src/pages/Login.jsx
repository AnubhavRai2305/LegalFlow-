// src/pages/Login.jsx
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { User, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import '../styles/Login.css';

const Login = () => {
  const { login, isLoading, error } = useContext(AuthContext);
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const success = await login(credentials.username, credentials.password);
    
    if (success) {
      navigate('/dashboard'); 
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass-panel">
        <div className="login-header">
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Sign in to your secure workspace</p>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Username</label>
            <div className="input-wrapper">
              <User size={18} className="input-icon" />
              <input 
                type="text" 
                name="username"
                value={credentials.username}
                onChange={handleChange}
                placeholder="Enter your username"
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input 
                type="password" 
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary btn-login" disabled={isLoading}>
            {isLoading ? 'Authenticating...' : (
              <>
                Secure Login
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="demo-credentials">
          <p className="demo-title">Test Accounts</p>
          <div className="demo-accounts">
            <div className="demo-account">
              <span className="role-badge senior">Senior</span>
              <code>senior1 / password123</code>
            </div>
            <div className="demo-account">
              <span className="role-badge junior">Junior</span>
              <code>junior1 / password123</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;