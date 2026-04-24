import { BaseApi } from './sharedApi';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'on-leave';
  joinDate: string;
  managerId?: string;
  skills: string[];
  currentProjects: string[];
  performance: {
    rating: number;
    lastReview: string;
    nextReview: string;
  };
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'on-hold' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  startDate: string;
  endDate?: string;
  budget: number;
  spent: number;
  team: Array<{
    userId: string;
    role: string;
    allocation: number;
  }>;
  milestones: Array<{
    id: string;
    name: string;
    dueDate: string;
    status: 'pending' | 'completed' | 'overdue';
    progress: number;
  }>;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  assignedTo: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  dueDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  tags: string[];
  dependencies: string[];
  comments: Array<{
    id: string;
    userId: string;
    message: string;
    createdAt: string;
  }>;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeamPerformance {
  teamId: string;
  period: {
    startDate: string;
    endDate: string;
  };
  metrics: {
    productivity: number;
    quality: number;
    collaboration: number;
    innovation: number;
  };
  individualScores: Array<{
    userId: string;
    overall: number;
    productivity: number;
    quality: number;
    collaboration: number;
    innovation: number;
  }>;
  trends: Array<{
    date: string;
    score: number;
  }>;
}

export interface Resource {
  id: string;
  name: string;
  type: 'human' | 'equipment' | 'facility' | 'software';
  capacity: number;
  allocated: number;
  available: number;
  utilization: number;
  cost: number;
  location?: string;
  specifications?: Record<string, any>;
  maintenance?: Array<{
    date: string;
    type: string;
    cost: number;
    status: string;
  }>;
}

// Manager specific API methods
export class ManagerApi extends BaseApi {
  // Team Management
  async getTeamMembers(filters?: {
    department?: string;
    status?: string;
    skill?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ members: TeamMember[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/manager/team${params ? `?${params}` : ''}`);
  }

  async getTeamMember(memberId: string): Promise<TeamMember> {
    return this.get(`/manager/team/${memberId}`);
  }

  async updateTeamMember(memberId: string, memberData: Partial<TeamMember>): Promise<TeamMember> {
    return this.put(`/manager/team/${memberId}`, memberData);
  }

  async assignTeamMemberToProject(memberId: string, projectId: string, role: string, allocation: number): Promise<void> {
    return this.post(`/manager/team/${memberId}/assign`, { projectId, role, allocation });
  }

  async removeTeamMemberFromProject(memberId: string, projectId: string): Promise<void> {
    return this.delete(`/manager/team/${memberId}/projects/${projectId}`);
  }

  async requestTeamMemberLeave(memberId: string, leaveData: {
    type: string;
    startDate: string;
    endDate: string;
    reason: string;
  }): Promise<void> {
    return this.post(`/manager/team/${memberId}/leave`, leaveData);
  }

  async getTeamMemberPerformance(memberId: string, period?: { startDate: string; endDate: string }): Promise<{
    current: TeamPerformance;
    history: Array<{
      period: string;
      overall: number;
    }>;
    goals: Array<{
      id: string;
      title: string;
      target: number;
      current: number;
      dueDate: string;
      status: string;
    }>;
  }> {
    const params = period ? new URLSearchParams(period).toString() : '';
    return this.get(`/manager/team/${memberId}/performance${params ? `?${params}` : ''}`);
  }

  // Project Management
  async getProjects(filters?: {
    status?: string;
    priority?: string;
    department?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ projects: Project[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/manager/projects${params ? `?${params}` : ''}`);
  }

  async createProject(projectData: Omit<Project, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<Project> {
    return this.post('/manager/projects', projectData);
  }

  async updateProject(projectId: string, projectData: Partial<Project>): Promise<Project> {
    return this.put(`/manager/projects/${projectId}`, projectData);
  }

  async getProject(projectId: string): Promise<Project> {
    return this.get(`/manager/projects/${projectId}`);
  }

  async updateProjectStatus(projectId: string, status: string, reason?: string): Promise<Project> {
    return this.put(`/manager/projects/${projectId}/status`, { status, reason });
  }

  async addProjectMilestone(projectId: string, milestone: {
    name: string;
    dueDate: string;
    description?: string;
  }): Promise<Project> {
    return this.post(`/manager/projects/${projectId}/milestones`, milestone);
  }

  async updateProjectMilestone(projectId: string, milestoneId: string, milestone: Partial<{
    name: string;
    dueDate: string;
    status: string;
    progress: number;
  }>): Promise<Project> {
    return this.put(`/manager/projects/${projectId}/milestones/${milestoneId}`, milestone);
  }

  async deleteProject(projectId: string): Promise<void> {
    return this.delete(`/manager/projects/${projectId}`);
  }

  // Task Management
  async getTasks(filters?: {
    projectId?: string;
    assignedTo?: string;
    status?: string;
    priority?: string;
    dueDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{ tasks: Task[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/manager/tasks${params ? `?${params}` : ''}`);
  }

  async createTask(taskData: Omit<Task, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    return this.post('/manager/tasks', taskData);
  }

  async updateTask(taskId: string, taskData: Partial<Task>): Promise<Task> {
    return this.put(`/manager/tasks/${taskId}`, taskData);
  }

  async assignTask(taskId: string, assignedTo: string): Promise<Task> {
    return this.put(`/manager/tasks/${taskId}/assign`, { assignedTo });
  }

  async updateTaskStatus(taskId: string, status: string, comment?: string): Promise<Task> {
    return this.put(`/manager/tasks/${taskId}/status`, { status, comment });
  }

  async addTaskComment(taskId: string, comment: string): Promise<Task> {
    return this.post(`/manager/tasks/${taskId}/comments`, { message: comment });
  }

  async deleteTask(taskId: string): Promise<void> {
    return this.delete(`/manager/tasks/${taskId}`);
  }

  // Performance Management
  async getTeamPerformance(teamId?: string, period?: { startDate: string; endDate: string }): Promise<TeamPerformance> {
    const params = new URLSearchParams({ ...(teamId && { teamId }), ...(period && period) } as any).toString();
    return this.get(`/manager/performance${params ? `?${params}` : ''}`);
  }

  async setPerformanceGoals(teamId: string, goals: Array<{
    memberId: string;
    goals: Array<{
      type: string;
      target: number;
      dueDate: string;
      description: string;
    }>;
  }>): Promise<void> {
    return this.post(`/manager/performance/${teamId}/goals`, { goals });
  }

  async submitPerformanceReview(reviewData: {
    memberId: string;
    period: { startDate: string; endDate: string };
    ratings: {
      productivity: number;
      quality: number;
      collaboration: number;
      innovation: number;
    };
    comments: {
      strengths: string[];
      improvements: string[];
      goals: string[];
    };
    recommendations?: string;
  }): Promise<void> {
    return this.post('/manager/performance/review', reviewData);
  }

  async getPerformanceReviews(memberId?: string, period?: { startDate: string; endDate: string }): Promise<Array<{
    id: string;
    memberId: string;
    reviewerId: string;
    period: { startDate: string; endDate: string };
    ratings: any;
    comments: any;
    submittedAt: string;
  }>> {
    const params = new URLSearchParams({ ...(memberId && { memberId }), ...(period && period) } as any).toString();
    return this.get(`/manager/performance/reviews${params ? `?${params}` : ''}`);
  }

  // Resource Management
  async getResources(filters?: {
    type?: string;
    location?: string;
    available?: boolean;
    page?: number;
    limit?: number;
  }): Promise<{ resources: Resource[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/manager/resources${params ? `?${params}` : ''}`);
  }

  async createResource(resourceData: Omit<Resource, 'id'>): Promise<Resource> {
    return this.post('/manager/resources', resourceData);
  }

  async updateResource(resourceId: string, resourceData: Partial<Resource>): Promise<Resource> {
    return this.put(`/manager/resources/${resourceId}`, resourceData);
  }

  async allocateResource(resourceId: string, allocation: {
    projectId: string;
    quantity: number;
    startDate: string;
    endDate: string;
    notes?: string;
  }): Promise<void> {
    return this.post(`/manager/resources/${resourceId}/allocate`, allocation);
  }

  async releaseResourceAllocation(resourceId: string, allocationId: string): Promise<void> {
    return this.delete(`/manager/resources/${resourceId}/allocations/${allocationId}`);
  }

  async getResourceUtilization(resourceId?: string, period?: { startDate: string; endDate: string }): Promise<{
    resourceId: string;
    resourceName: string;
    utilization: number;
    allocationHistory: Array<{
      projectId: string;
      quantity: number;
      startDate: string;
      endDate: string;
    }>;
    forecast: Array<{
      date: string;
      projectedUtilization: number;
    }>;
  }[]> {
    const params = new URLSearchParams({ ...(resourceId && { resourceId }), ...(period && period) } as any).toString();
    return this.get(`/manager/resources/utilization${params ? `?${params}` : ''}`);
  }

  // Reporting and Analytics
  async getManagerDashboard(timeRange?: string): Promise<{
    overview: {
      totalProjects: number;
      activeProjects: number;
      teamSize: number;
      totalTasks: number;
      completedTasks: number;
      overdueTasks: number;
    };
    performance: {
      teamProductivity: number;
      projectDeliveryRate: number;
      budgetUtilization: number;
      resourceEfficiency: number;
    };
    recentActivity: Array<{
      type: string;
      message: string;
      timestamp: string;
      priority: string;
    }>;
    upcomingDeadlines: Array<{
      type: 'project' | 'task' | 'milestone';
      title: string;
      dueDate: string;
      priority: string;
      assignees: string[];
    }>;
    budgetStatus: Array<{
      projectId: string;
      projectName: string;
      budget: number;
      spent: number;
      remaining: number;
      status: string;
    }>;
  }> {
    const params = timeRange ? `?range=${timeRange}` : '';
    return this.get(`/manager/dashboard${params}`);
  }

  async getProjectReports(filters?: {
    status?: string;
    priority?: string;
    department?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<Array<{
    projectId: string;
    projectName: string;
    status: string;
    progress: number;
    budgetUtilization: number;
    teamPerformance: number;
    risks: Array<{
      type: string;
      description: string;
      impact: string;
      mitigation?: string;
    }>;
    milestones: Array<{
      name: string;
      dueDate: string;
      status: string;
      progress: number;
    }>;
  }>> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/manager/reports/projects${params ? `?${params}` : ''}`);
  }

  async getTeamReports(filters?: {
    department?: string;
    skill?: string;
    performance?: string;
  }): Promise<Array<{
    memberId: string;
    memberName: string;
    role: string;
    department: string;
    currentProjects: number;
    completedTasks: number;
    performance: {
      overall: number;
      productivity: number;
      quality: number;
    };
    workload: {
      allocated: number;
      actual: number;
      utilization: number;
    };
    skills: string[];
  }>> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/manager/reports/team${params ? `?${params}` : ''}`);
  }

  // Export functionality
  async exportProjects(format: 'excel' | 'pdf', filters?: any): Promise<Blob> {
    const params = new URLSearchParams({ format, ...filters }).toString();
    const response = await fetch(`${this.baseUrl}/manager/projects/export?${params}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`);
    }

    return response.blob();
  }

  async exportTeamReport(format: 'excel' | 'pdf', filters?: any): Promise<Blob> {
    const params = new URLSearchParams({ format, ...filters }).toString();
    const response = await fetch(`${this.baseUrl}/manager/reports/team/export?${params}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`);
    }

    return response.blob();
  }

  // Notifications and Alerts
  async getManagerAlerts(): Promise<Array<{
    id: string;
    type: 'deadline' | 'budget' | 'performance' | 'resource';
    severity: 'low' | 'medium' | 'high' | 'critical';
    title: string;
    message: string;
    actionRequired: boolean;
    createdAt: string;
    relatedEntity: {
      type: string;
      id: string;
      name: string;
    };
  }>> {
    return this.get('/manager/alerts');
  }

  async dismissAlert(alertId: string): Promise<void> {
    return this.put(`/manager/alerts/${alertId}/dismiss`);
  }

  async acknowledgeAlert(alertId: string, action?: string): Promise<void> {
    return this.put(`/manager/alerts/${alertId}/acknowledge`, { action });
  }
}
