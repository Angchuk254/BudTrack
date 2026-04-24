import { useState } from 'react';
import { SapApi } from '../../services/api/sapApi';

export const useSAP = () => {
  const [api] = useState(() => new SapApi());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync Jobs Management
  const getSyncJobs = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncJobs(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync jobs');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createSyncJob = async (jobData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createSyncJob(jobData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create sync job');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const startSyncJob = async (jobId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.startSyncJob(jobId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start sync job');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const pauseSyncJob = async (jobId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.pauseSyncJob(jobId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to pause sync job');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cancelSyncJob = async (jobId: string, reason?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.cancelSyncJob(jobId, reason);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel sync job');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const retrySyncJob = async (jobId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.retrySyncJob(jobId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to retry sync job');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSyncJobLogs = async (jobId: string, filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncJobLogs(jobId, filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync job logs');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteSyncJob = async (jobId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteSyncJob(jobId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete sync job');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Sync Configuration Management
  const getSyncConfigurations = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncConfigurations();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync configurations');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createSyncConfiguration = async (configData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createSyncConfiguration(configData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create sync configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateSyncConfiguration = async (configId: string, configData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateSyncConfiguration(configId, configData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update sync configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const testSapConnection = async (configId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.testSapConnection(configId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to test SAP connection');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const activateSyncConfiguration = async (configId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.activateSyncConfiguration(configId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to activate sync configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deactivateSyncConfiguration = async (configId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deactivateSyncConfiguration(configId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to deactivate sync configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteSyncConfiguration = async (configId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteSyncConfiguration(configId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete sync configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // SAP Systems Management
  const getSapSystems = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSapSystems();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch SAP systems');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createSapSystem = async (systemData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createSapSystem(systemData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create SAP system');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateSapSystem = async (systemId: string, systemData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateSapSystem(systemId, systemData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update SAP system');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const testSapSystemConnection = async (systemId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.testSapSystemConnection(systemId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to test SAP system connection');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteSapSystem = async (systemId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteSapSystem(systemId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete SAP system');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Data Mappings
  const getDataMappings = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getDataMappings(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data mappings');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createDataMapping = async (mappingData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createDataMapping(mappingData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create data mapping');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateDataMapping = async (mappingId: string, mappingData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateDataMapping(mappingId, mappingData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update data mapping');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const testDataMapping = async (mappingId: string, sampleSize?: number) => {
    try {
      setLoading(true);
      setError(null);
      return await api.testDataMapping(mappingId, sampleSize);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to test data mapping');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteDataMapping = async (mappingId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteDataMapping(mappingId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete data mapping');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Sync Status and Monitoring
  const getSyncStatus = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync status');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSyncMetrics = async (timeRange?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncMetrics(timeRange);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync metrics');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSyncDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncDashboard();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync dashboard');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Manual Sync Operations
  const triggerManualSync = async (configurationId: string, options?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.triggerManualSync(configurationId, options);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to trigger manual sync');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSyncPreview = async (configurationId: string, options?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncPreview(configurationId, options);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync preview');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Data Validation
  const validateSyncData = async (jobId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.validateSyncData(jobId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to validate sync data');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Export and Import
  const exportSyncConfiguration = async (configurationId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.exportSyncConfiguration(configurationId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export sync configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const importSyncConfiguration = async (file: File) => {
    try {
      setLoading(true);
      setError(null);
      return await api.importSyncConfiguration(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import sync configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Real-time Sync Events
  const subscribeToSyncEvents = async (callback: (event: any) => void) => {
    try {
      return await api.subscribeToSyncEvents(callback);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to subscribe to sync events');
      throw err;
    }
  };

  // Error Handling and Recovery
  const getSyncErrors = async (jobId?: string, filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncErrors(jobId, filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sync errors');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resolveSyncError = async (errorId: string, resolution: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.resolveSyncError(errorId, resolution);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resolve sync error');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSyncRecoverySuggestions = async (jobId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSyncRecoverySuggestions(jobId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch recovery suggestions');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    loading,
    error,
    
    // Sync Jobs Management
    getSyncJobs,
    createSyncJob,
    startSyncJob,
    pauseSyncJob,
    cancelSyncJob,
    retrySyncJob,
    getSyncJobLogs,
    deleteSyncJob,
    
    // Sync Configuration Management
    getSyncConfigurations,
    createSyncConfiguration,
    updateSyncConfiguration,
    testSapConnection,
    activateSyncConfiguration,
    deactivateSyncConfiguration,
    deleteSyncConfiguration,
    
    // SAP Systems Management
    getSapSystems,
    createSapSystem,
    updateSapSystem,
    testSapSystemConnection,
    deleteSapSystem,
    
    // Data Mappings
    getDataMappings,
    createDataMapping,
    updateDataMapping,
    testDataMapping,
    deleteDataMapping,
    
    // Sync Status and Monitoring
    getSyncStatus,
    getSyncMetrics,
    getSyncDashboard,
    
    // Manual Sync Operations
    triggerManualSync,
    getSyncPreview,
    
    // Data Validation
    validateSyncData,
    
    // Export and Import
    exportSyncConfiguration,
    importSyncConfiguration,
    
    // Real-time Sync Events
    subscribeToSyncEvents,
    
    // Error Handling and Recovery
    getSyncErrors,
    resolveSyncError,
    getSyncRecoverySuggestions,
  };
};
