import React, { useState, useEffect } from 'react';
import { useSuperAdmin } from '../../../hooks/role/useSuperAdmin';
import { Link } from 'react-router-dom';
import './KPIDefinitions.css';

interface KPIDefinition {
  id: string;
  name: string;
  description: string;
  code: string;
  category: string;
  unit: string;
  calculationFormula: string;
  targetValue: number;
  currentValue: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  companies: Array<{
    id: string;
    name: string;
  }>;
}

interface FormData {
  name: string;
  description: string;
  code: string;
  category: string;
  unit: string;
  calculationFormula: string;
  targetValue: number;
  status: 'active' | 'inactive';
}

export const KPIDefinitions: React.FC = () => {
  const { loading } = useSuperAdmin();
  const [kpiDefinitions, setKPIDefinitions] = useState<KPIDefinition[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingKPI, setEditingKPI] = useState<KPIDefinition | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    code: '',
    category: '',
    unit: '',
    calculationFormula: '',
    targetValue: 0,
    status: 'active'
  });

  useEffect(() => {
    // Mock data for KPI definitions
    setKPIDefinitions([
      {
        id: '1',
        name: 'Revenue Growth Rate',
        description: 'Percentage increase in revenue compared to previous period',
        code: 'RGR',
        category: 'Financial',
        unit: '%',
        calculationFormula: '(Current Revenue - Previous Revenue) / Previous Revenue * 100',
        targetValue: 15,
        currentValue: 12.5,
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        companies: [
          { id: '1', name: 'TechCorp' },
          { id: '2', name: 'Manufacturing Co' }
        ]
      },
      {
        id: '2',
        name: 'Customer Satisfaction Score',
        description: 'Average customer satisfaction rating',
        code: 'CSAT',
        category: 'Customer',
        unit: 'Score',
        calculationFormula: 'Average of all customer satisfaction ratings',
        targetValue: 4.5,
        currentValue: 4.2,
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        companies: [
          { id: '1', name: 'TechCorp' }
        ]
      }
    ]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingKPI) {
      setKPIDefinitions(prev => prev.map(kpi => 
        kpi.id === editingKPI.id 
          ? { ...kpi, ...formData, updatedAt: new Date().toISOString() }
          : kpi
      ));
    } else {
      const newKPI: KPIDefinition = {
        id: Date.now().toString(),
        ...formData,
        currentValue: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        companies: []
      };
      setKPIDefinitions(prev => [...prev, newKPI]);
    }
    
    resetForm();
  };

  const handleEdit = (kpi: KPIDefinition) => {
    setEditingKPI(kpi);
    setFormData({
      name: kpi.name,
      description: kpi.description,
      code: kpi.code,
      category: kpi.category,
      unit: kpi.unit,
      calculationFormula: kpi.calculationFormula,
      targetValue: kpi.targetValue,
      status: kpi.status
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this KPI definition?')) {
      setKPIDefinitions(prev => prev.filter(kpi => kpi.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setKPIDefinitions(prev => prev.map(kpi => 
      kpi.id === id 
        ? { ...kpi, status: kpi.status === 'active' ? 'inactive' : 'active' }
        : kpi
    ));
  };

  const resetForm = () => {
    setShowModal(false);
    setEditingKPI(null);
    setFormData({
      name: '',
      description: '',
      code: '',
      category: '',
      unit: '',
      calculationFormula: '',
      targetValue: 0,
      status: 'active'
    });
  };

  const categories = ['Financial', 'Customer', 'HR', 'Operations', 'Quality', 'Safety', 'Environmental'];

  return (
    <div className="kpi-definitions">
      <div className="page-header">
        <div className="header-content">
          <h1>KPI Definitions</h1>
          <p>Define Key Performance Indicators with calculation formulas and targets</p>
        </div>
        <div className="header-actions">
          <Link to="/super-admin/cost-categories" className="btn btn-outline-secondary me-2">
            <i className="bi bi-arrow-left me-2"></i>
            Back to Cost Categories
          </Link>
          <Link to="/super-admin" className="btn btn-outline-primary">
            <i className="bi bi-house me-2"></i>
            Dashboard
          </Link>
        </div>
      </div>

      <div className="content-wrapper">
        {/* KPI Info */}
        <div className="info-card">
          <div className="info-header">
            <i className="bi bi-graph-up"></i>
            <h3>KPI Management</h3>
          </div>
          <div className="info-content">
            <p>Define comprehensive KPIs with calculation formulas:</p>
            <ul>
              <li>📊 Performance metrics and targets</li>
              <li>🔢 Custom calculation formulas</li>
              <li>📈 Category-based organization</li>
              <li>🎯 Target vs current values</li>
            </ul>
            <div className="kpi-stats">
              <div className="stat-item">
                <span className="stat-value">{kpiDefinitions.length}</span>
                <span className="stat-label">Total KPIs</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{kpiDefinitions.filter(k => k.status === 'active').length}</span>
                <span className="stat-label">Active KPIs</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{categories.length}</span>
                <span className="stat-label">Categories</span>
              </div>
            </div>
          </div>
        </div>

        {/* KPIs Table */}
        <div className="kpi-section">
          <div className="section-header">
            <h2>KPI Definitions</h2>
            <button 
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Define KPI
            </button>
          </div>

          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Code</th>
                  <th>Category</th>
                  <th>Unit</th>
                  <th>Target Value</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Companies</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {kpiDefinitions.map((kpi) => (
                  <tr key={kpi.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="kpi-icon me-2">
                          <i className="bi bi-graph-up"></i>
                        </div>
                        <div>
                          <div className="fw-semibold">{kpi.name}</div>
                          <small className="text-muted">{kpi.code}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-secondary">{kpi.code}</span>
                    </td>
                    <td>
                      <span className="badge bg-primary">{kpi.category}</span>
                    </td>
                    <td>{kpi.unit}</td>
                    <td>
                      <span className="badge bg-info">{kpi.targetValue} {kpi.unit}</span>
                    </td>
                    <td>
                      <div className="text-truncate" style={{ maxWidth: '200px' }} title={kpi.description}>
                        {kpi.description}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${kpi.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                        {kpi.status}
                      </span>
                    </td>
                    <td>
                      <span className="badge bg-warning">{kpi.companies.length} companies</span>
                    </td>
                    <td>{new Date(kpi.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="btn-group">
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleEdit(kpi)}
                          title="Edit"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-info"
                          onClick={() => {
                            alert(`Formula: ${kpi.calculationFormula}`);
                          }}
                          title="View Formula"
                        >
                          <i className="bi bi-calculator"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-warning"
                          onClick={() => toggleStatus(kpi.id)}
                          title={kpi.status === 'active' ? 'Deactivate' : 'Activate'}
                        >
                          <i className={`bi bi-${kpi.status === 'active' ? 'pause' : 'play'}`}></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(kpi.id)}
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
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingKPI ? 'Edit KPI Definition' : 'Define KPI'}
                </h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Code *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.code}
                          onChange={(e) => setFormData({...formData, code: e.target.value})}
                          required
                          placeholder="e.g., RGR, CSAT, ETR"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Category *</label>
                        <select
                          className="form-select"
                          value={formData.category}
                          onChange={(e) => setFormData({...formData, category: e.target.value})}
                          required
                        >
                          <option value="">Select Category</option>
                          {categories.map(category => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Unit *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.unit}
                          onChange={(e) => setFormData({...formData, unit: e.target.value})}
                          required
                          placeholder="e.g., %, Score, Count, $"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description *</label>
                    <textarea
                      className="form-control"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={2}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Calculation Formula *</label>
                    <textarea
                      className="form-control"
                      value={formData.calculationFormula}
                      onChange={(e) => setFormData({...formData, calculationFormula: e.target.value})}
                      rows={3}
                      required
                      placeholder="e.g., (Revenue - Cost) / Revenue * 100"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Target Value *</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      value={formData.targetValue}
                      onChange={(e) => setFormData({...formData, targetValue: parseFloat(e.target.value)})}
                      required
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
                    {loading ? 'Saving...' : (editingKPI ? 'Update' : 'Create')}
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
