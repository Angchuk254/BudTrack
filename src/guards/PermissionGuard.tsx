import type { ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import { hasPermission } from '../types/role';

interface PermissionGuardProps {
  permission: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export default function PermissionGuard({ permission, children, fallback }: PermissionGuardProps) {
  const { user } = useAuth();

  if (!user || !hasPermission(user.role, permission)) {
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
}
