export type UserRole = 'SUPER_ADMIN' | 'FINANCE_MANAGER' | 'SAP' | 'VIEWER' | 'MANAGER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
}

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  SUPER_ADMIN: [
    'dashboard',
    'admin_panel',
    'user_management',
    'finance_dashboard',
    'sap_integration',
    'budget_approval',
    'reports',
    'settings',
  ],
  FINANCE_MANAGER: [
    'dashboard',
    'finance_dashboard',
    'budget_approval',
    'reports',
    'sap_integration',
  ],
  SAP: [
    'dashboard',
    'sap_integration',
    'finance_dashboard',
  ],
  MANAGER: [
    'dashboard',
    'budget_approval',
    'reports',
  ],
  VIEWER: [
    'dashboard',
    'reports',
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function hasAnyPermission(role: UserRole, permissions: string[]): boolean {
  return permissions.some((p) => hasPermission(role, p));
}
