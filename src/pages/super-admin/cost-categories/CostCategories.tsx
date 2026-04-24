import React, { useState, useEffect } from 'react';
import { useSuperAdmin } from '../../../hooks/role/useSuperAdmin';
import { Link } from 'react-router-dom';
import './CostCategories.css';

interface CostCategory {
  id: string;
  name: string;
  code: string;
  description: string;
  parentId: string | null;
  level: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  children: CostCategory[];
}

interface FormData {
  name: string;
  description: string;
  code: string;
  parentId: string | null;
  status: 'active' | 'inactive';
}

export const CostCategories: React.FC = () => {
  const { loading } = useSuperAdmin();
  const [costCategories, setCostCategories] = useState<CostCategory[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CostCategory | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    code: '',
    parentId: null,
    status: 'active'
  });
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Mock data for cost categories with tree structure
    const mockData: CostCategory[] = [
      {
        id: '1',
        name: 'Direct Costs',
        code: 'DC',
        description: 'Direct cost categories',
        parentId: null,
        level: 0,
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        children: [
          {
            id: '2',
            name: 'Raw Materials',
            code: 'DC_RM',
            description: 'Raw material costs',
            parentId: '1',
            level: 1,
            status: 'active',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
            children: [
              {
                id: '3',
                name: 'Steel',
                code: 'DC_RM_STEEL',
                description: 'Steel raw materials',
                parentId: '2',
                level: 2,
                status: 'active',
                createdAt: '2024-01-01',
                updatedAt: '2024-01-01',
                children: []
              },
              {
                id: '4',
                name: 'Plastics',
                code: 'DC_RM_PLASTIC',
                description: 'Plastic raw materials',
                parentId: '2',
                level: 2,
                status: 'active',
                createdAt: '2024-01-01',
                updatedAt: '2024-01-01',
                children: []
              }
            ]
          },
          {
            id: '5',
            name: 'Labor',
            code: 'DC_LABOR',
            description: 'Direct labor costs',
            parentId: '1',
            level: 1,
            status: 'active',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
            children: []
          }
        ]
      },
      {
        id: '6',
        name: 'Indirect Costs',
        code: 'IC',
        description: 'Indirect cost categories',
        parentId: null,
        level: 0,
        status: 'active',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        children: [
          {
            id: '7',
            name: 'Overhead',
            code: 'IC_OVERHEAD',
            description: 'Overhead costs',
            parentId: '6',
            level: 1,
            status: 'active',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
            children: []
          }
        ]
      }
    ];
    setCostCategories(mockData);
  }, []);

  const toggleNodeExpansion = (nodeId: string) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  };

  const getParentOptions = (categories: CostCategory[], excludeId?: string) => {
    const options: CostCategory[] = [];
    
    const traverse = (cats: CostCategory[]) => {
      cats.forEach(cat => {
        if (cat.id !== excludeId) {
          options.push(cat);
          if (cat.children.length > 0) {
            traverse(cat.children);
          }
        }
      });
    };
    
    traverse(categories);
    return options;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCategory) {
      // Update existing category
      const updateCategory = (cats: CostCategory[]): CostCategory[] => {
        return cats.map(cat => 
          cat.id === editingCategory.id 
            ? { ...cat, ...formData, updatedAt: new Date().toISOString() }
            : cat
        );
      };
      setCostCategories(updateCategory(costCategories));
    } else {
      // Create new category
      const newCategory: CostCategory = {
        id: Date.now().toString(),
        ...formData,
        level: formData.parentId ? 1 : 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        children: []
      };
      
      if (formData.parentId) {
        // Add as child to parent
        const addToParent = (cats: CostCategory[]): CostCategory[] => {
          return cats.map(cat => {
            if (cat.id === formData.parentId) {
              return { ...cat, children: [...cat.children, newCategory] };
            } else if (cat.children.length > 0) {
              return { ...cat, children: addToParent(cat.children) };
            }
            return cat;
          });
        };
        setCostCategories(addToParent(costCategories));
      } else {
        // Add as root level
        setCostCategories([...costCategories, newCategory]);
      }
    }
    
    resetForm();
  };

  const handleEdit = (category: CostCategory) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      code: category.code,
      parentId: category.parentId,
      status: category.status
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this cost category?')) {
      const deleteCategory = (cats: CostCategory[]): CostCategory[] => {
        return cats.filter(cat => cat.id !== id).map(cat => ({
          ...cat,
          children: deleteCategory(cat.children)
        }));
      };
      setCostCategories(deleteCategory(costCategories));
    }
  };

  const toggleStatus = (id: string) => {
    const toggleCategoryStatus = (cats: CostCategory[]): CostCategory[] => {
      return cats.map(cat => {
        if (cat.id === id) {
          return { ...cat, status: cat.status === 'active' ? 'inactive' : 'active' };
        } else if (cat.children.length > 0) {
          return { ...cat, children: toggleCategoryStatus(cat.children) };
        }
        return cat;
      });
    };
    setCostCategories(toggleCategoryStatus(costCategories));
  };

  const resetForm = () => {
    setShowModal(false);
    setEditingCategory(null);
    setFormData({
      name: '',
      description: '',
      code: '',
      parentId: null,
      status: 'active'
    });
  };

  const renderTreeItem = (category: CostCategory) => {
    const hasChildren = category.children && category.children.length > 0;
    const isExpanded = expandedNodes.has(category.id);
    
    return (
      <React.Fragment key={category.id}>
        <tr>
          <td>
            <div className={`level-${category.level}`}>
              {hasChildren && (
                <button
                  className="tree-toggle"
                  onClick={() => toggleNodeExpansion(category.id)}
                >
                  {isExpanded ? '▼' : '▶'}
                </button>
              )}
              <i className="bi bi-folder tree-icon"></i>
              {category.name}
            </div>
          </td>
          <td>
            <span className="badge bg-secondary">{category.code}</span>
          </td>
          <td>{category.description}</td>
          <td>
            <span className={`badge ${category.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
              {category.status}
            </span>
          </td>
          <td>{category.level}</td>
          <td>{new Date(category.createdAt).toLocaleDateString()}</td>
          <td>
            <div className="btn-group">
              <button 
                className="btn btn-sm btn-outline-primary"
                onClick={() => handleEdit(category)}
                title="Edit"
              >
                <i className="bi bi-pencil"></i>
              </button>
              <button 
                className="btn btn-sm btn-outline-warning"
                onClick={() => toggleStatus(category.id)}
                title={category.status === 'active' ? 'Deactivate' : 'Activate'}
              >
                <i className={`bi bi-${category.status === 'active' ? 'pause' : 'play'}`}></i>
              </button>
              <button 
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleDelete(category.id)}
                title="Delete"
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </td>
        </tr>
        {hasChildren && isExpanded && category.children.map(child => renderTreeItem(child))}
      </React.Fragment>
    );
  };

  return (
    <div className="cost-categories">
      <div className="page-header">
        <div className="header-content">
          <h1>Cost Categories (Tree Structure)</h1>
          <p>Define hierarchical cost categories with parent-child relationships</p>
        </div>
        <div className="header-actions">
          <Link to="/super-admin/companies" className="btn btn-outline-secondary me-2">
            <i className="bi bi-arrow-left me-2"></i>
            Back to Companies
          </Link>
          <Link to="/super-admin" className="btn btn-outline-primary">
            <i className="bi bi-house me-2"></i>
            Dashboard
          </Link>
        </div>
      </div>

      <div className="content-wrapper">
        {/* Tree Info */}
        <div className="info-card">
          <div className="info-header">
            <i className="bi bi-diagram-3"></i>
            <h3>Tree Structure</h3>
          </div>
          <div className="info-content">
            <p>Cost categories support hierarchical parent-child relationships:</p>
            <ul>
              <li>📁 Root level categories (Level 0)</li>
              <li>📂 Subcategories (Level 1, 2, 3...)</li>
              <li>🔗 Parent-child relationships</li>
              <li>📊 Expandable tree view</li>
            </ul>
            <div className="tree-stats">
              <div className="stat-item">
                <span className="stat-value">{costCategories.length}</span>
                <span className="stat-label">Root Categories</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{costCategories.reduce((acc, cat) => acc + cat.children.length, 0)}</span>
                <span className="stat-label">Subcategories</span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Table */}
        <div className="categories-section">
          <div className="section-header">
            <h2>Cost Categories</h2>
            <button 
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Create Category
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
                  <th>Level</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {costCategories.map(category => renderTreeItem(category))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingCategory ? 'Edit Cost Category' : 'Create Cost Category'}
                </h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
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
                  <div className="mb-3">
                    <label className="form-label">Code *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.code}
                      onChange={(e) => setFormData({...formData, code: e.target.value})}
                      required
                      placeholder="e.g., DC_RM_STEEL"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Parent Category</label>
                    <select
                      className="form-select"
                      value={formData.parentId || ''}
                      onChange={(e) => setFormData({...formData, parentId: e.target.value || null})}
                    >
                      <option value="">Root Level (No Parent)</option>
                      {getParentOptions(costCategories, editingCategory?.id).map(category => (
                        <option key={category.id} value={category.id}>
                          {'  '.repeat(category.level)}{category.name}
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
                    {loading ? 'Saving...' : (editingCategory ? 'Update' : 'Create')}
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
