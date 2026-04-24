import { BaseApi } from './sharedApi';

export interface SyncJob {
  id: string;
  name: string;
  type: 'full' | 'incremental' | 'real-time';
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  startTime?: string;
  endTime?: string;
  duration?: number;
  recordsProcessed: number;
  totalRecords: number;
  errorMessage?: string;
  createdBy: string;
  createdAt: string;
}

export interface SyncConfiguration {
  id: string;
  name: string;
  sapSystem: string;
  endpoint: string;
  credentials: {
    username: string;
    client: string;
    language: string;
  };
  mappings: Array<{
    sapTable: string;
    localTable: string;
    fieldMappings: Record<string, string>;
    syncDirection: 'import' | 'export' | 'bidirectional';
    schedule?: {
      frequency: 'hourly' | 'daily' | 'weekly' | 'monthly';
      time?: string;
      enabled: boolean;
    };
  }>;
  isActive: boolean;
  lastSync?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface SyncLog {
  id: string;
  jobId: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  timestamp: string;
  details?: any;
  recordId?: string;
}

export interface SapSystem {
  id: string;
  name: string;
  description: string;
  host: string;
  systemNumber: string;
  client: string;
  language: string;
  isActive: boolean;
  connectionStatus: 'connected' | 'disconnected' | 'error';
  lastConnectionTest?: string;
  createdBy: string;
  createdAt: string;
}

export interface DataMapping {
  id: string;
  name: string;
  sourceSystem: 'sap' | 'local';
  sourceTable: string;
  targetSystem: 'sap' | 'local';
  targetTable: string;
  fieldMappings: Array<{
    sourceField: string;
    targetField: string;
    transformation?: string;
    defaultValue?: any;
  }>;
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// SAP Integration specific API methods
export class SapApi extends BaseApi {
  // Sync Jobs Management
  async getSyncJobs(filters?: {
    status?: string;
    type?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{ jobs: SyncJob[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/sap/jobs${params ? `?${params}` : ''}`);
  }

  async createSyncJob(jobData: {
    name: string;
    type: 'full' | 'incremental' | 'real-time';
    configurationId: string;
    scheduledTime?: string;
  }): Promise<SyncJob> {
    return this.post('/sap/jobs', jobData);
  }

  async startSyncJob(jobId: string): Promise<SyncJob> {
    return this.post(`/sap/jobs/${jobId}/start`);
  }

  async pauseSyncJob(jobId: string): Promise<SyncJob> {
    return this.post(`/sap/jobs/${jobId}/pause`);
  }

  async cancelSyncJob(jobId: string, reason?: string): Promise<SyncJob> {
    return this.post(`/sap/jobs/${jobId}/cancel`, { reason });
  }

  async retrySyncJob(jobId: string): Promise<SyncJob> {
    return this.post(`/sap/jobs/${jobId}/retry`);
  }

  async getSyncJobLogs(jobId: string, filters?: {
    level?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{ logs: SyncLog[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/sap/jobs/${jobId}/logs${params ? `?${params}` : ''}`);
  }

  async deleteSyncJob(jobId: string): Promise<void> {
    return this.delete(`/sap/jobs/${jobId}`);
  }

  // Sync Configuration Management
  async getSyncConfigurations(): Promise<SyncConfiguration[]> {
    return this.get('/sap/configurations');
  }

  async createSyncConfiguration(configData: Omit<SyncConfiguration, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<SyncConfiguration> {
    return this.post('/sap/configurations', configData);
  }

  async updateSyncConfiguration(configId: string, configData: Partial<SyncConfiguration>): Promise<SyncConfiguration> {
    return this.put(`/sap/configurations/${configId}`, configData);
  }

  async testSapConnection(configId: string): Promise<{
    success: boolean;
    message: string;
    responseTime?: number;
    systemInfo?: any;
  }> {
    return this.post(`/sap/configurations/${configId}/test`);
  }

  async activateSyncConfiguration(configId: string): Promise<SyncConfiguration> {
    return this.put(`/sap/configurations/${configId}/activate`);
  }

  async deactivateSyncConfiguration(configId: string): Promise<SyncConfiguration> {
    return this.put(`/sap/configurations/${configId}/deactivate`);
  }

  async deleteSyncConfiguration(configId: string): Promise<void> {
    return this.delete(`/sap/configurations/${configId}`);
  }

  // SAP Systems Management
  async getSapSystems(): Promise<SapSystem[]> {
    return this.get('/sap/systems');
  }

  async createSapSystem(systemData: Omit<SapSystem, 'id' | 'connectionStatus' | 'createdBy' | 'createdAt'>): Promise<SapSystem> {
    return this.post('/sap/systems', systemData);
  }

  async updateSapSystem(systemId: string, systemData: Partial<SapSystem>): Promise<SapSystem> {
    return this.put(`/sap/systems/${systemId}`, systemData);
  }

  async testSapSystemConnection(systemId: string): Promise<{
    success: boolean;
    message: string;
    responseTime?: number;
  }> {
    return this.post(`/sap/systems/${systemId}/test`);
  }

  async deleteSapSystem(systemId: string): Promise<void> {
    return this.delete(`/sap/systems/${systemId}`);
  }

  // Data Mappings
  async getDataMappings(filters?: {
    sourceSystem?: string;
    targetSystem?: string;
    sourceTable?: string;
    targetTable?: string;
  }): Promise<DataMapping[]> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/sap/mappings${params ? `?${params}` : ''}`);
  }

  async createDataMapping(mappingData: Omit<DataMapping, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<DataMapping> {
    return this.post('/sap/mappings', mappingData);
  }

  async updateDataMapping(mappingId: string, mappingData: Partial<DataMapping>): Promise<DataMapping> {
    return this.put(`/sap/mappings/${mappingId}`, mappingData);
  }

  async testDataMapping(mappingId: string, sampleSize?: number): Promise<{
    success: boolean;
    message: string;
    sampleData?: Array<any>;
    transformations?: Array<any>;
  }> {
    const params = sampleSize ? `?sampleSize=${sampleSize}` : '';
    return this.post(`/sap/mappings/${mappingId}/test${params}`);
  }

  async deleteDataMapping(mappingId: string): Promise<void> {
    return this.delete(`/sap/mappings/${mappingId}`);
  }

  // Sync Status and Monitoring
  async getSyncStatus(): Promise<{
    activeJobs: number;
    completedJobs: number;
    failedJobs: number;
    totalRecordsProcessed: number;
    averageProcessingTime: number;
    lastSyncTime?: string;
    systemHealth: 'healthy' | 'warning' | 'critical';
  }> {
    return this.get('/sap/status');
  }

  async getSyncMetrics(timeRange?: string): Promise<{
    jobsByStatus: Array<{ status: string; count: number }>;
    jobsByType: Array<{ type: string; count: number }>;
    processingTimes: Array<{ date: string; avgTime: number }>;
    recordVolumes: Array<{ date: string; records: number }>;
    errorRates: Array<{ date: string; rate: number }>;
    systemPerformance: {
      cpu: number;
      memory: number;
      network: number;
    };
  }> {
    const params = timeRange ? `?range=${timeRange}` : '';
    return this.get(`/sap/metrics${params}`);
  }

  async getSyncDashboard(): Promise<{
    overview: {
      totalConfigurations: number;
      activeConfigurations: number;
      totalJobs: number;
      runningJobs: number;
      recentJobs: SyncJob[];
    };
    systemHealth: {
      sapSystems: Array<{
        id: string;
        name: string;
        status: string;
        lastSync?: string;
      }>;
      overallHealth: string;
    };
    recentActivity: Array<{
      type: string;
      message: string;
      timestamp: string;
      status: string;
    }>;
  }> {
    return this.get('/sap/dashboard');
  }

  // Manual Sync Operations
  async triggerManualSync(configurationId: string, options?: {
    tables?: string[];
    filters?: Record<string, any>;
    batchSize?: number;
  }): Promise<SyncJob> {
    return this.post(`/sap/sync/trigger`, { configurationId, ...options });
  }

  async getSyncPreview(configurationId: string, options?: {
    tables?: string[];
    filters?: Record<string, any>;
    limit?: number;
  }): Promise<{
    tables: Array<{
      name: string;
      recordCount: number;
      sampleData: Array<any>;
    }>;
    totalRecords: number;
    estimatedDuration: number;
  }> {
    const params = new URLSearchParams(options as any).toString();
    return this.get(`/sap/sync/preview/${configurationId}${params ? `?${params}` : ''}`);
  }

  // Data Validation
  async validateSyncData(jobId: string): Promise<{
    isValid: boolean;
    issues: Array<{
      type: 'error' | 'warning';
      table: string;
      record: string;
      field: string;
      message: string;
    }>;
    summary: {
      totalRecords: number;
      validRecords: number;
      errorRecords: number;
      warningRecords: number;
    };
  }> {
    return this.post(`/sap/jobs/${jobId}/validate`);
  }

  // Export and Import
  async exportSyncConfiguration(configurationId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/sap/configurations/${configurationId}/export`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`);
    }

    return response.blob();
  }

  async importSyncConfiguration(file: File): Promise<SyncConfiguration> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${this.baseUrl}/sap/configurations/import`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Import failed: ${response.statusText}`);
    }

    return response.json();
  }

  // Real-time Sync Events
  async subscribeToSyncEvents(callback: (event: {
    type: string;
    jobId: string;
    data: any;
    timestamp: string;
  }) => void): Promise<() => void> {
    const ws = new WebSocket(`${this.baseUrl.replace('http', 'ws')}/sap/events`);
    
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        callback(data);
      } catch (error) {
        console.error('WebSocket message parse error:', error);
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    // Return unsubscribe function
    return () => {
      ws.close();
    };
  }

  // Error Handling and Recovery
  async getSyncErrors(jobId?: string, filters?: {
    level?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{
    errors: Array<{
      id: string;
      jobId: string;
      type: string;
      message: string;
      timestamp: string;
      resolved: boolean;
      resolution?: string;
    }>;
    total: number;
    page: number;
    totalPages: number;
  }> {
    const params = new URLSearchParams({ ...filters, ...(jobId && { jobId }) } as any).toString();
    return this.get(`/sap/errors${params ? `?${params}` : ''}`);
  }

  async resolveSyncError(errorId: string, resolution: string): Promise<void> {
    return this.put(`/sap/errors/${errorId}/resolve`, { resolution });
  }

  async getSyncRecoverySuggestions(jobId: string): Promise<Array<{
    type: 'retry' | 'skip' | 'manual' | 'config';
    suggestion: string;
    confidence: number;
    steps?: string[];
  }>> {
    return this.get(`/sap/jobs/${jobId}/recovery-suggestions`);
  }
}
