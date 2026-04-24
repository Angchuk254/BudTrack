import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import './SAPIntegration.css';

export default function SAPIntegration() {
  const { user } = useAuth();
  const [syncStatus] = useState('Connected');
  const [lastSync] = useState('2026-04-23 10:30 AM');

  return (
    <div className="sap-container">
      <h2 className="sap-title">SAP Integration</h2>
      {/* <p className="sap-welcome">Welcome, <strong>{user?.name}</strong></p> */}

      <div className={`status-card status-${syncStatus.toLowerCase()}`}>
        <p><strong>Status:</strong> {syncStatus}</p>
        <p><strong>Last Sync:</strong> {lastSync}</p>
      </div>

      <h3 className="sap-section-title">Sync Jobs</h3>
      <ul className="sync-jobs-list">
        <li className="sync-job success">Budget Master Data - Success</li>
        <li className="sync-job success">Cost Center Mapping - Success</li>
        <li className="sync-job pending">GL Account Sync - Pending</li>
      </ul>

      <button className="sap-button">Trigger Manual Sync</button>
    </div>
  );
}
