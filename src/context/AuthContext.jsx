// src/context/AuthContext.jsx
import React, { createContext, useState } from 'react';
import { authenticateUser } from '../utils/fakeAuth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  
  const [currentUser, setCurrentUser] = useState(null);
  
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (username, password) => {
    setIsLoading(true);
    setError(null);

    try {

      const response = await authenticateUser(username, password);
      
      if (response.success) {
        setCurrentUser(response.data);
        return true; 
      }
    } catch (err) {
      setError(err.message || 'Login failed');
      return false; 
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const userRole = currentUser ? currentUser.role : null;

  return (
    <AuthContext.Provider value={{ currentUser, userRole, isLoading, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};