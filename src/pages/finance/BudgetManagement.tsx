import React, { useState, useEffect } from 'react';
import { useFinance } from '../../hooks/role/useFinance';

interface Budget {
  id: string;
  name: string;
  description: string;
  amount: number;
  spent: number;
  remaining: number;
  status: 'active' | 'inactive';
  period: string;
  createdAt: string;
}

export const BudgetManagement: React.FC = () => {
  const { loading } = useFinance();
  const [budgets, setBudgets] = useState<Budget[]>([]);

  useEffect(() => {
    // Mock data for finance role
    setBudgets([
      {
        id: '1',
        name: 'Marketing Budget 2024',
        description: 'Annual marketing and advertising budget',
        amount: 500000,
        spent: 125000,
        remaining: 375000,
        status: 'active',
        period: '2024',
        createdAt: '2024-01-01'
      },
      {
        id: '2',
        name: 'Operations Budget Q1',
        description: 'First quarter operational expenses',
        amount: 200000,
        spent: 180000,
        remaining: 20000,
        status: 'active',
        period: '2024-Q1',
        createdAt: '2024-01-01'
      }
    ]);
  }, []);

  return (
    <div className="budget-management">
      <div className="page-header">
        <h1>Budget Management</h1>
        <div className="text-muted">Finance Role - Budget Overview and Management</div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Budget Name</th>
              <th>Period</th>
              <th>Total Amount</th>
              <th>Spent</th>
              <th>Remaining</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map((budget) => (
              <tr key={budget.id}>
                <td>
                  <div className="fw-semibold">{budget.name}</div>
                  <small className="text-muted">{budget.description}</small>
                </td>
                <td>{budget.period}</td>
                <td>${budget.amount.toLocaleString()}</td>
                <td>${budget.spent.toLocaleString()}</td>
                <td>
                  <span className={`badge ${budget.remaining > 0 ? 'bg-success' : 'bg-danger'}`}>
                    ${budget.remaining.toLocaleString()}
                  </span>
                </td>
                <td>
                  <span className={`badge ${budget.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                    {budget.status}
                  </span>
                </td>
                <td>
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-primary">
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-info">
                      <i className="bi bi-eye"></i>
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
