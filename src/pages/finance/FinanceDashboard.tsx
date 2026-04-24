import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import './FinanceDashboard.css';

export default function FinanceDashboard() {
  const { user } = useAuth();
  const [budgets] = useState([
    { id: 'B001', name: 'Q1 Marketing', amount: 50000, spent: 32000, status: 'Active' },
    { id: 'B002', name: 'IT Infrastructure', amount: 120000, spent: 45000, status: 'Active' },
    { id: 'B003', name: 'HR Training', amount: 25000, spent: 26000, status: 'Overrun' },
  ]);

  return (
    <div className="finance-container">
      <h2 className="finance-title">Finance Dashboard</h2>
      {/* <p className="finance-welcome">Welcome, <strong>{user?.name}</strong></p> */}

      <h3 className="finance-section-title">Budget Tracking</h3>
      <div className="table-responsive">
        <table className="finance-table">
          <thead>
            <tr>
              <th>Budget ID</th>
              <th>Name</th>
              <th className="text-right">Allocated</th>
              <th className="text-right">Spent</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.name}</td>
                <td className="text-right">${b.amount.toLocaleString()}</td>
                <td className="text-right">${b.spent.toLocaleString()}</td>
                <td>
                  <span className={`status-badge status-${b.status.toLowerCase()}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
