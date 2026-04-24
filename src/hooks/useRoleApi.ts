import { useAuth } from './useAuth';
import { useSuperAdmin } from './role/useSuperAdmin';
import { useFinance } from './role/useFinance';
import { useSAP } from './role/useSAP';
import { useManager } from './role/useManager';
import { useViewer } from './role/useViewer';

export const useRoleApi = () => {
  const { user } = useAuth();
  
  switch(user?.role) {
    case 'SUPER_ADMIN':
      return useSuperAdmin();
    case 'FINANCE_MANAGER':
      return useFinance();
    case 'SAP':
      return useSAP();
    case 'MANAGER':
      return useManager();
    case 'VIEWER':
      return useViewer();
    default:
      throw new Error(`Invalid role: ${user?.role}`);
  }
};

// Type guards for role-specific functionality
export const isSuperAdmin = (role?: string) => role === 'SUPER_ADMIN';
export const isFinanceManager = (role?: string) => role === 'FINANCE_MANAGER';
export const isSAP = (role?: string) => role === 'SAP';
export const isManager = (role?: string) => role === 'MANAGER';
export const isViewer = (role?: string) => role === 'VIEWER';

// Hook to check current user role
export const useUserRole = () => {
  const { user } = useAuth();
  
  return {
    role: user?.role,
    isSuperAdmin: isSuperAdmin(user?.role),
    isFinanceManager: isFinanceManager(user?.role),
    isSAP: isSAP(user?.role),
    isManager: isManager(user?.role),
    isViewer: isViewer(user?.role),
  };
};
