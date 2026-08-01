import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api.js';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on application mount
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('srmist_research_token');
      if (token) {
        try {
          // Hit the verify me endpoint to load profile
          const data = await api.get('/auth/me');
          if (data && data.success) {
            setUser(data.user);
          } else {
            localStorage.removeItem('srmist_research_token');
          }
        } catch (error) {
          console.error('[Auth Context] Session restoration failed:', error.message);
          localStorage.removeItem('srmist_research_token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    restoreSession();
  }, []);

  /**
   * Triggers login request to the API
   * @param {string} email 
   * @param {string} password 
   */
  const login = async (email, password) => {
    try {
      const data = await api.post('/auth/login', { email, password });
      
      if (data && data.success) {
        localStorage.setItem('srmist_research_token', data.token);
        setUser(data.user);
        return { success: true };
      } else {
        return { 
          success: false, 
          message: data?.message || 'Login failed. Invalid response structure.' 
        };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.message || 'Login failed. Incorrect credentials.' 
      };
    }
  };

  /**
   * Signs out the user and wipes the localStorage token
   */
  const logout = () => {
    localStorage.removeItem('srmist_research_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;
