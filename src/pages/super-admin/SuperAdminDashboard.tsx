import React, { useState, useEffect } from 'react';
import { useSuperAdmin } from '../../hooks/role/useSuperAdmin';
import { Link } from 'react-router-dom';
import './SuperAdminDashboard.css';

interface DashboardStats {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  change?: number;
  changeType?: 'increase' | 'decrease';
}

interface RecentActivity {
  id: string;
  type: 'create' | 'update' | 'delete' | 'assign' | 'remove';
  entity: string;
  entityName: string;
  description: string;
  timestamp: string;
  user: string;
}

export const SuperAdminDashboard: React.FC = () => {
  const { loading } = useSuperAdmin();
  const [stats, setStats] = useState<DashboardStats[]>([]);
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);

  useEffect(() => {
    // Mock data for Super Admin dashboard
    setStats([
      {
        title: 'Total Companies',
        value: 156,
        icon: 'bi bi-building',
        color: '#007bff',
        change: 12,
        changeType: 'increase'
      },
      {
        title: 'Active Users',
        value: '2,847',
        icon: 'bi bi-people-fill',
        color: '#28a745',
        change: 8,
        changeType: 'increase'
      },
      {
        title: 'Organization Groups',
        value: 24,
        icon: 'bi bi-diagram-3',
        color: '#17a2b8',
        change: 2,
        changeType: 'increase'
      },
      {
        title: 'KPI Definitions',
        value: 89,
        icon: 'bi bi-graph-up',
        color: '#ffc107',
        change: -3,
        changeType: 'decrease'
      }
    ]);

    setRecentActivities([
      {
        id: '1',
        type: 'create',
        entity: 'company',
        entityName: 'TechCorp Solutions',
        description: 'New company created by Super Admin',
        timestamp: '2024-04-24T10:30:00Z',
        user: 'John Doe'
      },
      {
        id: '2',
        type: 'assign',
        entity: 'admin',
        entityName: 'Sarah Wilson',
        description: 'Assigned as company admin to TechCorp',
        timestamp: '2024-04-24T09:45:00Z',
        user: 'John Doe'
      },
      {
        id: '3',
        type: 'update',
        entity: 'kpi',
        entityName: 'Revenue Growth Rate',
        description: 'KPI definition updated',
        timestamp: '2024-04-24T09:15:00Z',
        user: 'Jane Smith'
      },
      {
        id: '4',
        type: 'delete',
        entity: 'cost-category',
        entityName: 'Raw Materials',
        description: 'Cost category deleted',
        timestamp: '2024-04-24T08:30:00Z',
        user: 'Mike Johnson'
      }
    ]);
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'create': return 'bi bi-plus-circle text-success';
      case 'update': return 'bi bi-pencil text-primary';
      case 'delete': return 'bi bi-trash text-danger';
      case 'assign': return 'bi bi-person-plus text-info';
      case 'remove': return 'bi bi-person-dash text-warning';
      default: return 'bi bi-info-circle';
    }
  };

  const getActivityTypeLabel = (type: string) => {
    switch (type) {
      case 'create': return 'Created';
      case 'update': return 'Updated';
      case 'delete': return 'Deleted';
      case 'assign': return 'Assigned';
      case 'remove': return 'Removed';
      default: return type;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="super-admin-dashboard">
      {/* <div className="dashboard-header">
        <h1>Super Admin Dashboard</h1>
        <p className="dashboard-subtitle">System overview and management controls</p>
      </div> */}

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              <i className={stat.icon}></i>
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-title">{stat.title}</p>
              {/* {stat.change !== undefined && (
                <div className={`stat-change ${stat.changeType}`}>
                  <i className={`bi bi-${stat.changeType === 'increase' ? 'arrow-up' : 'arrow-down'}`}></i>
                  {Math.abs(stat.change)}%
                </div>
              )} */}
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="dashboard-content">
        <div className="content-left">
          {/* Quick Actions */}
          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              <Link to="/super-admin/organizations" className="action-card">
                <i className="bi bi-diagram-3 action-icon"></i>
                <span>Create Org & Industry</span>
              </Link>
              <Link to="/super-admin/companies" className="action-card">
                <i className="bi bi-shop action-icon"></i>
                <span>Create Companies</span>
              </Link>
              <Link to="/super-admin/cost-categories" className="action-card">
                <i className="bi bi-folder action-icon"></i>
                <span>Cost Categories</span>
              </Link>
              <Link to="/super-admin/kpi-definitions" className="action-card">
                <i className="bi bi-graph-up action-icon"></i>
                <span>KPI Definitions</span>
              </Link>
              <Link to="/super-admin/company-admins" className="action-card">
                <i className="bi bi-people action-icon"></i>
                <span>Assign Admins</span>
              </Link>
            </div>
          </div>

         
        </div>

       
      </div>
    </div>
  );
};
