import React, { useState, useEffect } from 'react';
import { useSuperAdmin } from '../../../hooks/role/useSuperAdmin';
import { Link } from 'react-router-dom';
import './CompanyManagement.css';

interface Company {
  id: string;
  name: string;
  code: string;
  description: string;
  organizationId: string;
  industryTypeId: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

interface Organization {
  id: string;
  name: string;
  code: string;
}

interface IndustryType {
  id: string;
  name: string;
  code: string;
}

interface FormData {
  name: string;
  code: string;
  description: string;
  organizationId: string;
  industryTypeId: string;
  status: 'active' | 'inactive';
}

export const CompanyManagement: React.FC = () => {
  const { loading } = useSuperAdmin();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [industryTypes, setIndustryTypes] = useState<IndustryType[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    code: '',
    description: '',
    organizationId: '',
    industryTypeId: '',
    status: 'active'
  });

  useEffect(() => {
    // Mock data - in real app, this would come from API
    setOrganizations([
      { id: '1', name: 'Technology', code: 'TECH' },
      { id: '2', name: 'Manufacturing', code: 'MANUF' },
      { id: '3', name: 'Healthcare', code: 'HC' }
    ]);

    setIndustryTypes([
      { id: '1', name: 'Software Development', code: 'SW_DEV' },
      { id: '2', name: 'Manufacturing', code: 'MFG' },
      { id: '3', name: 'Healthcare Services', code: 'HC_SVC' }
    ]);

    setCompanies([
      {
        id: '1',
        name: 'TechCorp Solutions',
        code: 'TECH001',
        description: 'Leading software development company',
        organizationId: '1',
        industryTypeId: '1',
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      },
      {
        id: '2',
        name: 'FactoryCo Industries',
        code: 'MFG001',
        description: 'Industrial manufacturing solutions',
        organizationId: '2',
        industryTypeId: '2',
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      }
    ]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCompany) {
      setCompanies(prev => prev.map(company => 
        company.id === editingCompany.id 
          ? { ...company, ...formData, updatedAt: new Date().toISOString() }
          : company
      ));
    } else {
      const newCompany: Company = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setCompanies(prev => [...prev, newCompany]);
    }
    
    resetForm();
  };

  const handleEdit = (company: Company) => {
    setEditingCompany(company);
    setFormData({
      name: company.name,
      code: company.code,
      description: company.description,
      organizationId: company.organizationId,
      industryTypeId: company.industryTypeId,
      status: company.status
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      setCompanies(prev => prev.filter(company => company.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setCompanies(prev => prev.map(company => 
      company.id === id 
        ? { ...company, status: company.status === 'active' ? 'inactive' : 'active' }
        : company
    ));
  };

  const resetForm = () => {
    setShowModal(false);
    setEditingCompany(null);
    setFormData({
      name: '',
      code: '',
      description: '',
      organizationId: '',
      industryTypeId: '',
      status: 'active'
    });
  };

  const getOrganizationName = (organizationId: string) => {
    const org = organizations.find(o => o.id === organizationId);
    return org ? org.name : 'Unknown';
  };

  const getIndustryTypeName = (industryTypeId: string) => {
    const industry = industryTypes.find(i => i.id === industryTypeId);
    return industry ? industry.name : 'Unknown';
  };

  return (
    <div className="company-management">
      <div className="page-header">
        <div className="header-content">
          <h1>Company Management</h1>
          <p>Create companies based on organization and industry type data</p>
        </div>
        <div className="header-actions">
          <Link to="/super-admin/organizations" className="btn btn-outline-secondary me-2">
            <i className="bi bi-arrow-left me-2"></i>
            Back to Organizations
          </Link>
          <Link to="/super-admin" className="btn btn-outline-primary">
            <i className="bi bi-house me-2"></i>
            Dashboard
          </Link>
        </div>
      </div>

      <div className="content-wrapper">
        {/* Prerequisites Info */}
        <div className="info-card">
          <div className="info-header">
            <i className="bi bi-info-circle"></i>
            <h3>Prerequisites</h3>
          </div>
          <div className="info-content">
            <p>Before creating companies, ensure you have:</p>
            <ul>
              <li>✅ Created Organizations</li>
              <li>✅ Defined Industry Types</li>
              <li>✅ Both are active and available</li>
            </ul>
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-value">{organizations.length}</span>
                <span className="stat-label">Organizations</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{industryTypes.length}</span>
                <span className="stat-label">Industry Types</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{companies.length}</span>
                <span className="stat-label">Companies</span>
              </div>
            </div>
          </div>
        </div>

        {/* Companies Table */}
        <div className="companies-section">
          <div className="section-header">
            <h2>Companies</h2>
            <button 
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
              disabled={organizations.length === 0 || industryTypes.length === 0}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Create Company
            </button>
          </div>

          {organizations.length === 0 || industryTypes.length === 0 ? (
            <div className="empty-state">
              <i className="bi bi-exclamation-triangle"></i>
              <h3>Missing Prerequisites</h3>
              <p>You need to create organizations and industry types before adding companies.</p>
              <Link to="/super-admin/organizations" className="btn btn-primary">
                <i className="bi bi-arrow-right me-2"></i>
                Go to Organization Management
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Code</th>
                    <th>Organization</th>
                    <th>Industry Type</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map((company) => (
                    <tr key={company.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="company-icon me-2">
                            <i className="bi bi-shop"></i>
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
                        <span className="badge bg-primary">{getOrganizationName(company.organizationId)}</span>
                      </td>
                      <td>
                        <span className="badge bg-info">{getIndustryTypeName(company.industryTypeId)}</span>
                      </td>
                      <td>
                        <div className="text-truncate" style={{ maxWidth: '200px' }} title={company.description}>
                          {company.description}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${company.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                          {company.status}
                        </span>
                      </td>
                      <td>{new Date(company.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="btn-group">
                          <button 
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(company)}
                            title="Edit"
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button 
                            className="btn btn-sm btn-outline-warning"
                            onClick={() => toggleStatus(company.id)}
                            title={company.status === 'active' ? 'Deactivate' : 'Activate'}
                          >
                            <i className={`bi bi-${company.status === 'active' ? 'pause' : 'play'}`}></i>
                          </button>
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(company.id)}
                            title="Delete"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingCompany ? 'Edit Company' : 'Create Company'}
                </h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Company Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Company Code *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.code}
                      onChange={(e) => setFormData({...formData, code: e.target.value})}
                      required
                      placeholder="e.g., TECH001, MFG001"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Organization *</label>
                    <select
                      className="form-select"
                      value={formData.organizationId}
                      onChange={(e) => setFormData({...formData, organizationId: e.target.value})}
                      required
                    >
                      <option value="">Select Organization</option>
                      {organizations.map(org => (
                        <option key={org.id} value={org.id}>
                          {org.name} ({org.code})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Industry Type *</label>
                    <select
                      className="form-select"
                      value={formData.industryTypeId}
                      onChange={(e) => setFormData({...formData, industryTypeId: e.target.value})}
                      required
                    >
                      <option value="">Select Industry Type</option>
                      {industryTypes.map(industry => (
                        <option key={industry.id} value={industry.id}>
                          {industry.name} ({industry.code})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={3}
                      placeholder="Brief description of the company"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value as 'active' | 'inactive'})}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (editingCompany ? 'Update' : 'Create')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
