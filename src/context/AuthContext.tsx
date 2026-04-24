import React, { createContext, useState, useCallback } from 'react';
import type { User, UserRole } from '../types/role';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // In dev, auto-login with a mock user for convenience
    const saved = localStorage.getItem('budtrack_user');
    if (saved) return JSON.parse(saved);
    return null;
  });

  const login = useCallback((newUser: User) => {
    setUser(newUser);
    localStorage.setItem('budtrack_user', JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('budtrack_user');
  }, []);

  const switchRole = useCallback(
    (role: UserRole) => {
      if (user) {
        const updated = { ...user, role };
        setUser(updated);
        localStorage.setItem('budtrack_user', JSON.stringify(updated));
      }
    },
    [user]
  );

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    switchRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
