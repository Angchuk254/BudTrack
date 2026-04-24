import React, { useState, useEffect } from 'react';
import { useManager } from '../../hooks/role/useManager';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'active' | 'inactive';
  tasksCompleted: number;
  tasksTotal: number;
}

export const TeamManagement: React.FC = () => {
  const { loading } = useManager();
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    // Mock data for manager role
    setTeamMembers([
      {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice@company.com',
        role: 'Developer',
        department: 'Engineering',
        status: 'active',
        tasksCompleted: 12,
        tasksTotal: 15
      },
      {
        id: '2',
        name: 'Bob Smith',
        email: 'bob@company.com',
        role: 'Designer',
        department: 'Design',
        status: 'active',
        tasksCompleted: 8,
        tasksTotal: 10
      },
      {
        id: '3',
        name: 'Carol White',
        email: 'carol@company.com',
        role: 'Analyst',
        department: 'Analytics',
        status: 'inactive',
        tasksCompleted: 5,
        tasksTotal: 8
      }
    ]);
  }, []);

  const getPerformanceBadge = (completed: number, total: number) => {
    const percentage = (completed / total) * 100;
    if (percentage >= 80) return 'bg-success';
    if (percentage >= 60) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="team-management">
      <div className="page-header">
        <h1>Team Management</h1>
        <div className="text-muted">Manager Role - Team Performance and Task Management</div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Team Member</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Task Progress</th>
              <th>Performance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teamMembers.map((member) => (
              <tr key={member.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <div className="avatar-circle me-2">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <div className="fw-semibold">{member.name}</div>
                      <small className="text-muted">{member.email}</small>
                    </div>
                  </div>
                </td>
                <td>{member.role}</td>
                <td>{member.department}</td>
                <td>
                  <span className={`badge ${member.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                    {member.status}
                  </span>
                </td>
                <td>
                  <div className="progress" style={{ width: '100px' }}>
                    <div
                      className="progress-bar"
                      style={{ width: `${(member.tasksCompleted / member.tasksTotal) * 100}%` }}
                    >
                      {member.tasksCompleted}/{member.tasksTotal}
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge ${getPerformanceBadge(member.tasksCompleted, member.tasksTotal)}`}>
                    {Math.round((member.tasksCompleted / member.tasksTotal) * 100)}%
                  </span>
                </td>
                <td>
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-primary">
                      <i className="bi bi-person"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-info">
                      <i className="bi bi-list-task"></i>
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
