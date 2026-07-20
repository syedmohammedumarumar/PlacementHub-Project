import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ id: 1, name: 'Demo Student', email: 'student@college.edu', role: 'student' });
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default true for Phase 1 testing
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    setUser({ id: 1, name: 'Demo Student', email, role: 'student' });
    setIsAuthenticated(true);
    localStorage.setItem('token', 'dummy-jwt-token');
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;
