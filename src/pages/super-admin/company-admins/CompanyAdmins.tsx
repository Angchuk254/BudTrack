import React, { useState, useEffect } from 'react';
import { useSuperAdmin } from '../../../hooks/role/useSuperAdmin';
import { Link } from 'react-router-dom';
import './CompanyAdmins.css';

interface Company {
  id: string;
  name: string;
  code: string;
  status: string;
  currentAdmins: Array<{
    id: string;
    name: string;
    email: string;
  }>;
}

interface User {
  id: string;
  name: string;
  email: string;
  currentRole: string;
  status: string;
}

export const CompanyAdmins: React.FC = () => {
  const { loading } = useSuperAdmin();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [availableUsers, setAvailableUsers] = useState<User[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock data for companies
    setCompanies([
      {
        id: '1',
        name: 'TechCorp Solutions',
        code: 'TECH001',
        status: 'active',
        currentAdmins: [
          { id: '1', name: 'John Doe', email: 'john@techcorp.com' },
          { id: '2', name: 'Jane Smith', email: 'jane@techcorp.com' }
        ]
      },
      {
        id: '2',
        name: 'Manufacturing Co',
        code: 'MFG001',
        status: 'active',
        currentAdmins: []
      },
      {
        id: '3',
        name: 'Healthcare Inc',
        code: 'HC001',
        status: 'inactive',
        currentAdmins: [
          { id: '3', name: 'Mike Johnson', email: 'mike@healthcare.com' }
        ]
      }
    ]);

    // Mock data for available users
    setAvailableUsers([
      { id: '1', name: 'John Doe', email: 'john@techcorp.com', currentRole: 'Company Admin', status: 'active' },
      { id: '2', name: 'Jane Smith', email: 'jane@techcorp.com', currentRole: 'Company Admin', status: 'active' },
      { id: '3', name: 'Mike Johnson', email: 'mike@healthcare.com', currentRole: 'Company Admin', status: 'active' },
      { id: '4', name: 'Sarah Wilson', email: 'sarah@company.com', currentRole: 'Manager', status: 'active' },
      { id: '5', name: 'Tom Brown', email: 'tom@company.com', currentRole: 'Viewer', status: 'active' },
      { id: '6', name: 'Emily Davis', email: 'emily@company.com', currentRole: 'Manager', status: 'inactive' }
    ]);
  }, []);

  const filteredUsers = availableUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAssignModal = (company: Company) => {
    setSelectedCompany(company);
    setSelectedUsers([]);
    setSearchTerm('');
    setShowModal(true);
  };

  const resetModal = () => {
    setShowModal(false);
    setSelectedCompany(null);
    setSelectedUsers([]);
    setSearchTerm('');
  };

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleAssignAdmins = () => {
    if (!selectedCompany) return;

    // Add selected users as admins to the company
    const newAdmins = selectedUsers.map(userId => {
      const user = availableUsers.find(u => u.id === userId);
      return {
        id: userId,
        name: user?.name || '',
        email: user?.email || ''
      };
    });

    setCompanies(prev => prev.map(company => 
      company.id === selectedCompany.id
        ? {
            ...company,
            currentAdmins: [...company.currentAdmins, ...newAdmins]
          }
        : company
    ));

    resetModal();
  };

  const handleRemoveAdmin = (companyId: string, adminId: string) => {
    if (window.confirm('Are you sure you want to remove this admin?')) {
      setCompanies(prev => prev.map(company => 
        company.id === companyId
          ? {
              ...company,
              currentAdmins: company.currentAdmins.filter(admin => admin.id !== adminId)
            }
          : company
      ));
    }
  };

  return (
    <div className="company-admins">
      <div className="page-header">
        <div className="header-content">
          <h1>Assign Company Admins</h1>
          <p>Manage and assign company administrators to each organization</p>
        </div>
        <div className="header-actions">
          <Link to="/super-admin/kpi-definitions" className="btn btn-outline-secondary me-2">
            <i className="bi bi-arrow-left me-2"></i>
            Back to KPI Definitions
          </Link>
          <Link to="/super-admin" className="btn btn-outline-primary">
            <i className="bi bi-house me-2"></i>
            Dashboard
          </Link>
        </div>
      </div>

      <div className="content-wrapper">
        {/* Admin Assignment Info */}
        <div className="info-card">
          <div className="info-header">
            <i className="bi bi-people"></i>
            <h3>Admin Assignment</h3>
          </div>
          <div className="info-content">
            <p>Assign company administrators to manage organization-specific data:</p>
            <ul>
              <li>👥 Assign multiple admins per company</li>
              <li>🔐 Role-based access control</li>
              <li>📊 Company-specific permissions</li>
              <li>🔄 Easy admin management</li>
            </ul>
            <div className="admin-stats">
              <div className="stat-item">
                <span className="stat-value">{companies.length}</span>
                <span className="stat-label">Total Companies</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{companies.reduce((acc, c) => acc + c.currentAdmins.length, 0)}</span>
                <span className="stat-label">Total Admins</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{availableUsers.length}</span>
                <span className="stat-label">Available Users</span>
              </div>
            </div>
          </div>
        </div>

        {/* Companies Table */}
        <div className="admins-section">
          <div className="section-header">
            <h2>Company Admin Assignments</h2>
          </div>

          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Code</th>
                  <th>Status</th>
                  <th>Current Admins</th>
                  <th>Admin Count</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((company) => (
                  <tr key={company.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="company-icon me-2">
                          <i className="bi bi-building"></i>
                        </div>
                        <div>
                          <div className="fw-semibold">{company.name}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-secondary">{company.code}</span>
                    </td>
                    <td>
                      <span className={`badge ${company.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                        {company.status}
                      </span>
                    </td>
                    <td>
                      <div className="admin-list">
                        {company.currentAdmins.length > 0 ? (
                          <div className="d-flex flex-wrap gap-1">
                            {company.currentAdmins.map((admin) => (
                              <span key={admin.id} className="badge bg-info text-dark">
                                {admin.name}
                                <button
                                  className="btn btn-sm btn-link p-0 ms-1 text-danger"
                                  onClick={() => handleRemoveAdmin(company.id, admin.id)}
                                  title="Remove admin"
                                >
                                  <i className="bi bi-x"></i>
                                </button>
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted">No admins assigned</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-warning">{company.currentAdmins.length}</span>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button 
                          className="btn btn-sm btn-primary"
                          onClick={() => openAssignModal(company)}
                          title="Assign Admins"
                        >
                          <i className="bi bi-person-plus"></i> Assign
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Assign Admins Modal */}
      {showModal && selectedCompany && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Assign Admins to {selectedCompany.name}
                </h5>
                <button type="button" className="btn-close" onClick={resetModal}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Search Users</label>
                  <input
                    type="text"
                    className="form-control"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name or email..."
                  />
                </div>

                <div className="mb-3">
                  <h6>Select Users to Assign ({selectedUsers.length} selected)</h6>
                  <div className="user-selection-list" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((user) => (
                        <div key={user.id} className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`user-${user.id}`}
                            checked={selectedUsers.includes(user.id)}
                            onChange={() => toggleUserSelection(user.id)}
                          />
                          <label className="form-check-label" htmlFor={`user-${user.id}`}>
                            <div className="d-flex justify-content-between align-items-start">
                              <div>
                                <div className="fw-semibold">{user.name}</div>
                                <small className="text-muted">{user.email}</small>
                              </div>
                              <div>
                                <span className="badge bg-secondary me-1">{user.currentRole}</span>
                                <span className={`badge ${user.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                                  {user.status}
                                </span>
                              </div>
                            </div>
                          </label>
                        </div>
                      ))
                    ) : (
                      <div className="text-muted text-center py-3">
                        No users found matching your search
                      </div>
                    )}
                  </div>
                </div>

                {selectedUsers.length > 0 && (
                  <div className="alert alert-info">
                    <strong>Selected Users:</strong>
                    <div className="mt-2">
                      {selectedUsers.map(userId => {
                        const user = availableUsers.find(u => u.id === userId);
                        return (
                          <span key={userId} className="badge bg-primary me-1">
                            {user?.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={resetModal}>
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary" 
                  onClick={handleAssignAdmins}
                  disabled={selectedUsers.length === 0 || loading}
                >
                  {loading ? 'Assigning...' : `Assign ${selectedUsers.length} Admin${selectedUsers.length !== 1 ? 's' : ''}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
