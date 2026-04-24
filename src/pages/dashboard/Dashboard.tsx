import { useAuth } from '../../hooks/useAuth';
import PermissionGuard from '../../guards/PermissionGuard';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard</h2>
      {/* <p className="dashboard-welcome">
        Welcome, <strong>{user?.name}</strong> ({user?.role})
      </p> */}

      <div className="dashboard-grid">
        <PermissionGuard permission="dashboard">
          <div className="dashboard-card">
            <h4 className="dashboard-card-title">Budget Overview</h4>
            <p className="dashboard-card-text">View your budget summary here.</p>
          </div>
        </PermissionGuard>

        <PermissionGuard permission="budget_approval">
          <div className="dashboard-card">
            <h4 className="dashboard-card-title">Pending Approvals</h4>
            <p className="dashboard-card-text">Budget requests awaiting your approval.</p>
          </div>
        </PermissionGuard>

        <PermissionGuard permission="reports">
          <div className="dashboard-card">
            <h4 className="dashboard-card-title">Reports</h4>
            <p className="dashboard-card-text">Generate and download reports.</p>
          </div>
        </PermissionGuard>
      </div>
    </div>
  );
}
