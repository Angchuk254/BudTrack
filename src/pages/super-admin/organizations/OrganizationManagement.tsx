import React, { useState, useEffect } from 'react';
import { useSuperAdmin } from '../../../hooks/role/useSuperAdmin';
import { Link } from 'react-router-dom';
import './OrganizationManagement.css';

interface Organization {
  id: string;
  name: string;
  description: string;
  code: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  companies: Array<{
    id: string;
    name: string;
  }>;
}

interface IndustryType {
  id: string;
  name: string;
  description: string;
  code: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

interface FormData {
  name: string;
  description: string;
  code: string;
  status: 'active' | 'inactive';
}

export const OrganizationManagement: React.FC = () => {
  const { loading } = useSuperAdmin();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [industryTypes, setIndustryTypes] = useState<IndustryType[]>([]);
  const [showOrgModal, setShowOrgModal] = useState(false);
  const [showIndustryModal, setShowIndustryModal] = useState(false);
  const [editingOrg, setEditingOrg] = useState<Organization | null>(null);
  const [editingIndustry, setEditingIndustry] = useState<IndustryType | null>(null);
  const [orgFormData, setOrgFormData] = useState<FormData>({
    name: '',
    description: '',
    code: '',
    status: 'active'
  });
  const [industryFormData, setIndustryFormData] = useState<FormData>({
    name: '',
    description: '',
    code: '',
    status: 'active'
  });

  useEffect(() => {
    // Mock data for organizations
    setOrganizations([
      {
        id: '1',
        name: 'Technology',
        description: 'Technology and software companies',
        code: 'TECH',
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        companies: [
          { id: '1', name: 'TechCorp' },
          { id: '2', name: 'SoftwareInc' }
        ]
      },
      {
        id: '2',
        name: 'Manufacturing',
        description: 'Manufacturing and industrial companies',
        code: 'MANUF',
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        companies: [
          { id: '3', name: 'FactoryCo' }
        ]
      }
    ]);

    // Mock data for industry types
    setIndustryTypes([
      {
        id: '1',
        name: 'Software Development',
        description: 'Companies that develop software products',
        code: 'SW_DEV',
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      },
      {
        id: '2',
        name: 'Manufacturing',
        description: 'Industrial manufacturing companies',
        code: 'MFG',
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      }
    ]);
  }, []);

  const handleOrgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingOrg) {
      setOrganizations(prev => prev.map(org => 
        org.id === editingOrg.id 
          ? { ...org, ...orgFormData, updatedAt: new Date().toISOString() }
          : org
      ));
    } else {
      const newOrg: Organization = {
        id: Date.now().toString(),
        ...orgFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        companies: []
      };
      setOrganizations(prev => [...prev, newOrg]);
    }
    
    resetOrgForm();
  };

  const handleIndustrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingIndustry) {
      setIndustryTypes(prev => prev.map(industry => 
        industry.id === editingIndustry.id 
          ? { ...industry, ...industryFormData, updatedAt: new Date().toISOString() }
          : industry
      ));
    } else {
      const newIndustry: IndustryType = {
        id: Date.now().toString(),
        ...industryFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setIndustryTypes(prev => [...prev, newIndustry]);
    }
    
    resetIndustryForm();
  };

  const handleEditOrg = (org: Organization) => {
    setEditingOrg(org);
    setOrgFormData({
      name: org.name,
      description: org.description,
      code: org.code,
      status: org.status
    });
    setShowOrgModal(true);
  };

  const handleEditIndustry = (industry: IndustryType) => {
    setEditingIndustry(industry);
    setIndustryFormData({
      name: industry.name,
      description: industry.description,
      code: industry.code,
      status: industry.status
    });
    setShowIndustryModal(true);
  };

  const handleDeleteOrg = (id: string) => {
    if (window.confirm('Are you sure you want to delete this organization?')) {
      setOrganizations(prev => prev.filter(org => org.id !== id));
    }
  };

  const handleDeleteIndustry = (id: string) => {
    if (window.confirm('Are you sure you want to delete this industry type?')) {
      setIndustryTypes(prev => prev.filter(industry => industry.id !== id));
    }
  };

  const toggleOrgStatus = (id: string) => {
    setOrganizations(prev => prev.map(org => 
      org.id === id 
        ? { ...org, status: org.status === 'active' ? 'inactive' : 'active' }
        : org
    ));
  };

  const toggleIndustryStatus = (id: string) => {
    setIndustryTypes(prev => prev.map(industry => 
      industry.id === id 
        ? { ...industry, status: industry.status === 'active' ? 'inactive' : 'active' }
        : industry
    ));
  };

  const resetOrgForm = () => {
    setShowOrgModal(false);
    setEditingOrg(null);
    setOrgFormData({
      name: '',
      description: '',
      code: '',
      status: 'active'
    });
  };

  const resetIndustryForm = () => {
    setShowIndustryModal(false);
    setEditingIndustry(null);
    setIndustryFormData({
      name: '',
      description: '',
      code: '',
      status: 'active'
    });
  };

  return (
    <div className="organization-management">
      <div className="page-header">
        <div className="header-content">
          <h1>Organization & Industry Management</h1>
          <p>Create and manage organizations and industry types</p>
        </div>
        <div className="header-actions">
          <Link to="/super-admin" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>
            Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Organizations Section */}
      <div className="section">
        <div className="section-header">
          <h2>Organizations</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowOrgModal(true)}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Create Organization
          </button>
        </div>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Code</th>
                <th>Description</th>
                <th>Status</th>
                <th>Companies</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {organizations.map((org) => (
                <tr key={org.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="org-icon me-2">
                        <i className="bi bi-building"></i>
                      </div>
                      <div>
                        <div className="fw-semibold">{org.name}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-secondary">{org.code}</span>
                  </td>
                  <td>{org.description}</td>
                  <td>
                    <span className={`badge ${org.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                      {org.status}
                    </span>
                  </td>
                  <td>
                    <span className="badge bg-info">{org.companies.length} companies</span>
                  </td>
                  <td>{new Date(org.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="btn-group">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEditOrg(org)}
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-warning"
                        onClick={() => toggleOrgStatus(org.id)}
                        title={org.status === 'active' ? 'Deactivate' : 'Activate'}
                      >
                        <i className={`bi bi-${org.status === 'active' ? 'pause' : 'play'}`}></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteOrg(org.id)}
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
      </div>

      {/* Industry Types Section */}
      <div className="section">
        <div className="section-header">
          <h2>Industry Types</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowIndustryModal(true)}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Create Industry Type
          </button>
        </div>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Code</th>
                <th>Description</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {industryTypes.map((industry) => (
                <tr key={industry.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="industry-icon me-2">
                        <i className="bi bi-diagram-3"></i>
                      </div>
                      <div>
                        <div className="fw-semibold">{industry.name}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-secondary">{industry.code}</span>
                  </td>
                  <td>{industry.description}</td>
                  <td>
                    <span className={`badge ${industry.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                      {industry.status}
                    </span>
                  </td>
                  <td>{new Date(industry.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="btn-group">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEditIndustry(industry)}
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-warning"
                        onClick={() => toggleIndustryStatus(industry.id)}
                        title={industry.status === 'active' ? 'Deactivate' : 'Activate'}
                      >
                        <i className={`bi bi-${industry.status === 'active' ? 'pause' : 'play'}`}></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteIndustry(industry.id)}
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
      </div>

      {/* Organization Modal */}
      {showOrgModal && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingOrg ? 'Edit Organization' : 'Create Organization'}
                </h5>
                <button type="button" className="btn-close" onClick={resetOrgForm}></button>
              </div>
              <form onSubmit={handleOrgSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={orgFormData.name}
                      onChange={(e) => setOrgFormData({...orgFormData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Code *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={orgFormData.code}
                      onChange={(e) => setOrgFormData({...orgFormData, code: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      value={orgFormData.description}
                      onChange={(e) => setOrgFormData({...orgFormData, description: e.target.value})}
                      rows={3}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      value={orgFormData.status}
                      onChange={(e) => setOrgFormData({...orgFormData, status: e.target.value as 'active' | 'inactive'})}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetOrgForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (editingOrg ? 'Update' : 'Create')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Industry Type Modal */}
      {showIndustryModal && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingIndustry ? 'Edit Industry Type' : 'Create Industry Type'}
                </h5>
                <button type="button" className="btn-close" onClick={resetIndustryForm}></button>
              </div>
              <form onSubmit={handleIndustrySubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={industryFormData.name}
                      onChange={(e) => setIndustryFormData({...industryFormData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Code *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={industryFormData.code}
                      onChange={(e) => setIndustryFormData({...industryFormData, code: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      value={industryFormData.description}
                      onChange={(e) => setIndustryFormData({...industryFormData, description: e.target.value})}
                      rows={3}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      value={industryFormData.status}
                      onChange={(e) => setIndustryFormData({...industryFormData, status: e.target.value as 'active' | 'inactive'})}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetIndustryForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (editingIndustry ? 'Update' : 'Create')}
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
