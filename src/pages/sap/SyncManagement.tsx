import React, { useState, useEffect } from 'react';
import { useSAP } from '../../hooks/role/useSAP';

interface SyncJob {
  id: string;
  name: string;
  type: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  lastRun: string;
  nextRun?: string;
  progress?: number;
}

export const SyncManagement: React.FC = () => {
  const { loading } = useSAP();
  const [syncJobs, setSyncJobs] = useState<SyncJob[]>([]);

  useEffect(() => {
    // Mock data for SAP role
    setSyncJobs([
      {
        id: '1',
        name: 'Customer Data Sync',
        type: 'Customer Master',
        status: 'running',
        lastRun: '2024-01-15 10:30:00',
        nextRun: '2024-01-15 11:30:00',
        progress: 65
      },
      {
        id: '2',
        name: 'Financial Data Sync',
        type: 'Financial Documents',
        status: 'completed',
        lastRun: '2024-01-15 09:00:00',
        nextRun: '2024-01-16 09:00:00',
        progress: 100
      },
      {
        id: '3',
        name: 'Inventory Sync',
        type: 'Material Master',
        status: 'failed',
        lastRun: '2024-01-15 08:00:00',
        nextRun: '2024-01-15 09:00:00'
      }
    ]);
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-primary';
      case 'completed':
        return 'bg-success';
      case 'failed':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <div className="sync-management">
      <div className="page-header">
        <h1>SAP Sync Management</h1>
        <div className="text-muted">SAP Role - Data Synchronization and Integration</div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Sync Job</th>
              <th>Type</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Last Run</th>
              <th>Next Run</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {syncJobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <div className="fw-semibold">{job.name}</div>
                </td>
                <td>{job.type}</td>
                <td>
                  <span className={`badge ${getStatusBadge(job.status)}`}>
                    {job.status}
                  </span>
                </td>
                <td>
                  {job.progress !== undefined ? (
                    <div className="progress" style={{ width: '100px' }}>
                      <div
                        className="progress-bar"
                        style={{ width: `${job.progress}%` }}
                      >
                        {job.progress}%
                      </div>
                    </div>
                  ) : (
                    '-'
                  )}
                </td>
                <td>{job.lastRun}</td>
                <td>{job.nextRun || 'Not scheduled'}</td>
                <td>
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-primary">
                      <i className="bi bi-play"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-info">
                      <i className="bi bi-clock-history"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
