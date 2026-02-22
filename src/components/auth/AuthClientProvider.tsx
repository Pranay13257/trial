'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { getAuthUser, getAuthToken, clearAuth } from '@/lib/auth';
import type { AuthContext as AuthContextType, AuthUser } from '@/lib/types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthClientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setLoading(false);
      setIsAuthenticated(false);
      return;
    }

    const userData = getAuthUser();
    if (userData) {
      setUser(userData);
      setIsAuthenticated(true);
    } else {
      clearAuth();
      setIsAuthenticated(false);
    }
    setLoading(false);
  }, []);

  const logout = () => {
    clearAuth();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthClientProvider');
  }
  return context;
};
