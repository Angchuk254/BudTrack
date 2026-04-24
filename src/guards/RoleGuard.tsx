import type { ReactNode } from 'react';
import { useRoleGuard } from '../hooks/useAuth';
import type { UserRole } from '../types/role';
import Unauthorized from '../pages/Unauthorized';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: ReactNode;
  fallback?: ReactNode;
}

export default function RoleGuard({ allowedRoles, children, fallback }: RoleGuardProps) {
  const { isAllowed } = useRoleGuard(allowedRoles);

  if (!isAllowed) {
    return fallback ? <>{fallback}</> : <Unauthorized />;
  }

  return <>{children}</>;
}
