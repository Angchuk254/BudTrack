import React, { useState, useEffect } from 'react';
import { useViewer } from '../../hooks/role/useViewer';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  projectName: string;
}

export const TaskView: React.FC = () => {
  const { loading } = useViewer();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    // Mock data for viewer role
    setTasks([
      {
        id: '1',
        title: 'Update dashboard design',
        description: 'Revamp the main dashboard UI with new components',
        status: 'in-progress',
        priority: 'high',
        dueDate: '2024-01-20',
        projectName: 'Website Redesign'
      },
      {
        id: '2',
        title: 'Review documentation',
        description: 'Review and update API documentation',
        status: 'todo',
        priority: 'medium',
        dueDate: '2024-01-25',
        projectName: 'API Development'
      },
      {
        id: '3',
        title: 'Fix navigation bug',
        description: 'Resolve mobile navigation menu issue',
        status: 'completed',
        priority: 'high',
        dueDate: '2024-01-15',
        projectName: 'Website Redesign'
      }
    ]);
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success';
      case 'in-progress':
        return 'bg-primary';
      default:
        return 'bg-secondary';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-danger';
      case 'medium':
        return 'bg-warning';
      default:
        return 'bg-info';
    }
  };

  return (
    <div className="task-view">
      <div className="page-header">
        <h1>My Tasks</h1>
        <div className="text-muted">Viewer Role - Task Overview and Management</div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <div>
                    <div className="fw-semibold">{task.title}</div>
                    <small className="text-muted">{task.description}</small>
                  </div>
                </td>
                <td>{task.projectName}</td>
                <td>
                  <span className={`badge ${getStatusBadge(task.status)}`}>
                    {task.status}
                  </span>
                </td>
                <td>
                  <span className={`badge ${getPriorityBadge(task.priority)}`}>
                    {task.priority}
                  </span>
                </td>
                <td>{task.dueDate}</td>
                <td>
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-primary">
                      <i className="bi bi-eye"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-success">
                      <i className="bi bi-check"></i>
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
