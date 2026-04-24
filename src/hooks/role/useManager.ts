import { useState } from 'react';
import { ManagerApi } from '../../services/api/managerApi';

export const useManager = () => {
  const [api] = useState(() => new ManagerApi());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Team Management
  const getTeamMembers = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getTeamMembers(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch team members');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getTeamMember = async (memberId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getTeamMember(memberId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch team member');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTeamMember = async (memberId: string, memberData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateTeamMember(memberId, memberData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update team member');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const assignTeamMemberToProject = async (memberId: string, projectId: string, role: string, allocation: number) => {
    try {
      setLoading(true);
      setError(null);
      return await api.assignTeamMemberToProject(memberId, projectId, role, allocation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to assign team member to project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeTeamMemberFromProject = async (memberId: string, projectId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.removeTeamMemberFromProject(memberId, projectId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove team member from project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const requestTeamMemberLeave = async (memberId: string, leaveData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.requestTeamMemberLeave(memberId, leaveData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to request team member leave');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getTeamMemberPerformance = async (memberId: string, period?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getTeamMemberPerformance(memberId, period);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch team member performance');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Project Management
  const getProjects = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getProjects(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (projectData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createProject(projectData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProject = async (projectId: string, projectData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateProject(projectId, projectData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getProject = async (projectId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getProject(projectId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProjectStatus = async (projectId: string, status: string, reason?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateProjectStatus(projectId, status, reason);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project status');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const addProjectMilestone = async (projectId: string, milestone: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.addProjectMilestone(projectId, milestone);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add project milestone');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProjectMilestone = async (projectId: string, milestoneId: string, milestone: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateProjectMilestone(projectId, milestoneId, milestone);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project milestone');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (projectId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteProject(projectId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Task Management
  const getTasks = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getTasks(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tasks');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createTask(taskData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (taskId: string, taskData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateTask(taskId, taskData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const assignTask = async (taskId: string, assignedTo: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.assignTask(taskId, assignedTo);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to assign task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTaskStatus = async (taskId: string, status: string, comment?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateTaskStatus(taskId, status, comment);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task status');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const addTaskComment = async (taskId: string, comment: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.addTaskComment(taskId, comment);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add task comment');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteTask(taskId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Performance Management
  const getTeamPerformance = async (teamId?: string, period?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getTeamPerformance(teamId, period);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch team performance');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const setPerformanceGoals = async (teamId: string, goals: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.setPerformanceGoals(teamId, goals);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to set performance goals');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const submitPerformanceReview = async (reviewData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.submitPerformanceReview(reviewData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit performance review');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getPerformanceReviews = async (memberId?: string, period?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getPerformanceReviews(memberId, period);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch performance reviews');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Resource Management
  const getResources = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getResources(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch resources');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createResource = async (resourceData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createResource(resourceData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create resource');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateResource = async (resourceId: string, resourceData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateResource(resourceId, resourceData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update resource');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const allocateResource = async (resourceId: string, allocation: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.allocateResource(resourceId, allocation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to allocate resource');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const releaseResourceAllocation = async (resourceId: string, allocationId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.releaseResourceAllocation(resourceId, allocationId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to release resource allocation');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getResourceUtilization = async (resourceId?: string, period?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getResourceUtilization(resourceId, period);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch resource utilization');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Reporting and Analytics
  const getManagerDashboard = async (timeRange?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getManagerDashboard(timeRange);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch manager dashboard');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getProjectReports = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getProjectReports(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch project reports');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getTeamReports = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getTeamReports(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch team reports');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Export functionality
  const exportProjects = async (format: 'excel' | 'pdf', filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.exportProjects(format, filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export projects');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const exportTeamReport = async (format: 'excel' | 'pdf', filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.exportTeamReport(format, filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export team report');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Notifications and Alerts
  const getManagerAlerts = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getManagerAlerts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch manager alerts');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const dismissAlert = async (alertId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.dismissAlert(alertId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to dismiss alert');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const acknowledgeAlert = async (alertId: string, action?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.acknowledgeAlert(alertId, action);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to acknowledge alert');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    loading,
    error,
    
    // Team Management
    getTeamMembers,
    getTeamMember,
    updateTeamMember,
    assignTeamMemberToProject,
    removeTeamMemberFromProject,
    requestTeamMemberLeave,
    getTeamMemberPerformance,
    
    // Project Management
    getProjects,
    createProject,
    updateProject,
    getProject,
    updateProjectStatus,
    addProjectMilestone,
    updateProjectMilestone,
    deleteProject,
    
    // Task Management
    getTasks,
    createTask,
    updateTask,
    assignTask,
    updateTaskStatus,
    addTaskComment,
    deleteTask,
    
    // Performance Management
    getTeamPerformance,
    setPerformanceGoals,
    submitPerformanceReview,
    getPerformanceReviews,
    
    // Resource Management
    getResources,
    createResource,
    updateResource,
    allocateResource,
    releaseResourceAllocation,
    getResourceUtilization,
    
    // Reporting and Analytics
    getManagerDashboard,
    getProjectReports,
    getTeamReports,
    
    // Export functionality
    exportProjects,
    exportTeamReport,
    
    // Notifications and Alerts
    getManagerAlerts,
    dismissAlert,
    acknowledgeAlert,
  };
};
