import { BaseApi } from './sharedApi';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  lastLogin?: string;
}

export interface SystemLog {
  id: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  message: string;
  timestamp: string;
  userId?: string;
  action: string;
  details?: any;
}

export interface SystemSettings {
  id: string;
  key: string;
  value: any;
  description: string;
  category: string;
  updatedAt: string;
  updatedBy: string;
}

export interface RolePermission {
  role: string;
  permissions: string[];
  description: string;
}

// Super Admin specific API methods
export class SuperAdminApi extends BaseApi {
  // User Management
  async getUsers(filters?: {
    role?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ users: User[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/admin/users${params ? `?${params}` : ''}`);
  }

  async createUser(userData: {
    name: string;
    email: string;
    role: string;
    password?: string;
  }): Promise<User> {
    return this.post('/admin/users', userData);
  }

  async updateUser(userId: string, userData: Partial<User>): Promise<User> {
    return this.put(`/admin/users/${userId}`, userData);
  }

  async updateUserRole(userId: string, role: string): Promise<User> {
    return this.put(`/admin/users/${userId}/role`, { role });
  }

  async suspendUser(userId: string, reason?: string): Promise<User> {
    return this.put(`/admin/users/${userId}/suspend`, { reason });
  }

  async activateUser(userId: string): Promise<User> {
    return this.put(`/admin/users/${userId}/activate`);
  }

  async deleteUser(userId: string): Promise<void> {
    return this.delete(`/admin/users/${userId}`);
  }

  async resetUserPassword(userId: string): Promise<{ tempPassword: string }> {
    return this.post(`/admin/users/${userId}/reset-password`);
  }

  // System Logs
  async getSystemLogs(filters?: {
    level?: string;
    userId?: string;
    action?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{ logs: SystemLog[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/admin/logs${params ? `?${params}` : ''}`);
  }

  async exportSystemLogs(filters?: any): Promise<Blob> {
    const params = new URLSearchParams(filters as any).toString();
    const response = await fetch(`${this.baseUrl}/admin/logs/export${params ? `?${params}` : ''}`, {
      headers: {
        ...this.headers,
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    
    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`);
    }
    
    return response.blob();
  }

  // System Settings
  async getSystemSettings(): Promise<SystemSettings[]> {
    return this.get('/admin/settings');
  }

  async updateSystemSetting(settingId: string, value: any): Promise<SystemSettings> {
    return this.put(`/admin/settings/${settingId}`, { value });
  }

  async createSystemSetting(setting: Omit<SystemSettings, 'id' | 'updatedAt' | 'updatedBy'>): Promise<SystemSettings> {
    return this.post('/admin/settings', setting);
  }

  async deleteSystemSetting(settingId: string): Promise<void> {
    return this.delete(`/admin/settings/${settingId}`);
  }

  // Role & Permissions Management
  async getRolePermissions(): Promise<RolePermission[]> {
    return this.get('/admin/roles');
  }

  async updateRolePermissions(role: string, permissions: string[]): Promise<RolePermission> {
    return this.put(`/admin/roles/${role}`, { permissions });
  }



  async getSystemMetrics(timeRange?: string): Promise<{
    requests: Array<{ timestamp: string; count: number }>;
    errors: Array<{ timestamp: string; count: number }>;
    responseTime: Array<{ timestamp: string; avg: number }>;
    users: Array<{ timestamp: string; active: number; total: number }>;
  }> {
    const params = timeRange ? `?range=${timeRange}` : '';
    return this.get(`/admin/metrics${params}`);
  }

  // Backup & Recovery
  async createBackup(type: 'full' | 'incremental'): Promise<{ backupId: string; status: string }> {
    return this.post('/admin/backup', { type });
  }

  async getBackups(): Promise<Array<{
    id: string;
    type: string;
    size: number;
    createdAt: string;
    status: string;
  }>> {
    return this.get('/admin/backups');
  }

  async restoreBackup(backupId: string): Promise<{ status: string }> {
    return this.post(`/admin/backup/${backupId}/restore`);
  }

  // Security
  async getSecurityAudit(filters?: {
    userId?: string;
    action?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<any> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/admin/security/audit${params ? `?${params}` : ''}`);
  }

  async getFailedLoginAttempts(limit?: number): Promise<Array<{
    id: string;
    email: string;
    ip: string;
    timestamp: string;
    userAgent?: string;
  }>> {
    const params = limit ? `?limit=${limit}` : '';
    return this.get(`/admin/security/failed-logins${params}`);
  }
}
