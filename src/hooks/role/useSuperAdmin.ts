import { useState } from 'react';
import { SuperAdminApi } from '../../services/api/superAdminApi';

export const useSuperAdmin = () => {
  const [api] = useState(() => new SuperAdminApi());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // User Management
  const getUsers = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getUsers(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch users');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (userData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createUser(userData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (userId: string, userData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateUser(userId, userData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update user');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (userId: string, role: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateUserRole(userId, role);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update user role');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const suspendUser = async (userId: string, reason?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.suspendUser(userId, reason);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to suspend user');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const activateUser = async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.activateUser(userId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to activate user');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteUser(userId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete user');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetUserPassword = async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.resetUserPassword(userId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset password');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // System Logs
  const getSystemLogs = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSystemLogs(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch system logs');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const exportSystemLogs = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.exportSystemLogs(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export logs');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // System Settings
  const getSystemSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSystemSettings();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch system settings');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateSystemSetting = async (settingId: string, value: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateSystemSetting(settingId, value);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update system setting');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createSystemSetting = async (setting: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createSystemSetting(setting);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create system setting');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteSystemSetting = async (settingId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteSystemSetting(settingId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete system setting');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Role & Permissions
  const getRolePermissions = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getRolePermissions();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch role permissions');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateRolePermissions = async (role: string, permissions: string[]) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateRolePermissions(role, permissions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update role permissions');
      throw err;
    } finally {
      setLoading(false);
    }
  };


  const getSystemMetrics = async (timeRange?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSystemMetrics(timeRange);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch system metrics');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Backup & Recovery
  const createBackup = async (type: 'full' | 'incremental') => {
    try {
      setLoading(true);
      setError(null);
      return await api.createBackup(type);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create backup');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getBackups = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getBackups();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch backups');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const restoreBackup = async (backupId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.restoreBackup(backupId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to restore backup');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Security
  const getSecurityAudit = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSecurityAudit(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch security audit');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getFailedLoginAttempts = async (limit?: number) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getFailedLoginAttempts(limit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch failed login attempts');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    loading,
    error,
    
    // User Management
    getUsers,
    createUser,
    updateUser,
    updateUserRole,
    suspendUser,
    activateUser,
    deleteUser,
    resetUserPassword,
    
    // System Logs
    getSystemLogs,
    exportSystemLogs,
    
    // System Settings
    getSystemSettings,
    updateSystemSetting,
    createSystemSetting,
    deleteSystemSetting,
    
    // Role & Permissions
    getRolePermissions,
    updateRolePermissions,

    getSystemMetrics,
    
    // Backup & Recovery
    createBackup,
    getBackups,
    restoreBackup,
    
    // Security
    getSecurityAudit,
    getFailedLoginAttempts,
  };
};
