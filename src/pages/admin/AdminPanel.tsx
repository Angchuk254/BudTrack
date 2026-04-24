import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import './AdminPanel.css';

export default function AdminPanel() {
  const { user } = useAuth();
  const [users] = useState([
    { id: '1', name: 'Alice', role: 'FINANCE_MANAGER', email: 'alice@budtrack.com' },
    { id: '2', name: 'Bob', role: 'SAP', email: 'bob@budtrack.com' },
    { id: '3', name: 'Charlie', role: 'VIEWER', email: 'charlie@budtrack.com' },
  ]);

  return (
    <div className="admin-container">
      <h2 className="admin-title">Admin Panel</h2>
      {/* <p className="admin-welcome">Logged in as <strong>{user?.name}</strong></p> */}

      <h3 className="admin-section-title">User Management</h3>
      <div className="table-responsive">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span className="role-badge">{u.role}</span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-primary">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
