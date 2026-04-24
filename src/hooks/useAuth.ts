import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import type { UserRole } from '../types/role';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function useRoleGuard(allowedRoles: UserRole[]) {
  const { user } = useAuth();
  const isAllowed = user ? allowedRoles.includes(user.role) : false;
  return { isAllowed, user };
}
