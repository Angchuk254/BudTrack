import { BaseApi } from './sharedApi';

export interface ViewerDashboard {
  overview: {
    totalProjects: number;
    activeProjects: number;
    completedTasks: number;
    upcomingDeadlines: number;
  };
  myProjects: Array<{
    id: string;
    name: string;
    status: string;
    progress: number;
    dueDate: string;
    role: string;
  }>;
  myTasks: Array<{
    id: string;
    title: string;
    status: string;
    priority: string;
    dueDate: string;
    projectName: string;
  }>;
  recentActivity: Array<{
    type: string;
    message: string;
    timestamp: string;
  }>;
  notifications: Array<{
    id: string;
    type: string;
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
  }>;
}

export interface ViewerProject {
  id: string;
  name: string;
  description: string;
  status: string;
  priority: string;
  startDate: string;
  endDate?: string;
  progress: number;
  budget: number;
  spent: number;
  team: Array<{
    userId: string;
    name: string;
    role: string;
    avatar?: string;
  }>;
  milestones: Array<{
    id: string;
    name: string;
    dueDate: string;
    status: string;
    progress: number;
  }>;
  documents: Array<{
    id: string;
    name: string;
    type: string;
    size: number;
    uploadedAt: string;
    uploadedBy: string;
    url: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface ViewerTask {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  project: {
    id: string;
    name: string;
    status: string;
  };
  assignedBy: {
    id: string;
    name: string;
    avatar?: string;
  };
  dependencies: Array<{
    id: string;
    title: string;
    status: string;
  }>;
  attachments: Array<{
    id: string;
    name: string;
    type: string;
    size: number;
    url: string;
  }>;
  comments: Array<{
    id: string;
    userId: string;
    userName: string;
    message: string;
    createdAt: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface ViewerDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  category: string;
  tags: string[];
  projectId?: string;
  projectName?: string;
  uploadedBy: {
    id: string;
    name: string;
    avatar?: string;
  };
  uploadedAt: string;
  updatedAt?: string;
  url: string;
  downloadCount: number;
  isFavorite: boolean;
}

export interface ViewerNotification {
  id: string;
  type: 'task_assigned' | 'project_update' | 'deadline_reminder' | 'comment_added' | 'document_shared';
  title: string;
  message: string;
  data?: {
    taskId?: string;
    projectId?: string;
    documentId?: string;
    commentId?: string;
  };
  read: boolean;
  createdAt: string;
}

// Viewer specific API methods
export class ViewerApi extends BaseApi {
  // Dashboard
  async getViewerDashboard(): Promise<ViewerDashboard> {
    return this.get('/viewer/dashboard');
  }

  // Projects
  async getViewerProjects(filters?: {
    status?: string;
    priority?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ projects: ViewerProject[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/viewer/projects${params ? `?${params}` : ''}`);
  }

  async getViewerProject(projectId: string): Promise<ViewerProject> {
    return this.get(`/viewer/projects/${projectId}`);
  }

  async getProjectDocuments(projectId: string): Promise<ViewerDocument[]> {
    return this.get(`/viewer/projects/${projectId}/documents`);
  }

  async downloadProjectDocument(projectId: string, documentId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/viewer/projects/${projectId}/documents/${documentId}/download`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Download failed: ${response.statusText}`);
    }

    return response.blob();
  }

  // Tasks
  async getViewerTasks(filters?: {
    status?: string;
    priority?: string;
    projectId?: string;
    dueDate?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ tasks: ViewerTask[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/viewer/tasks${params ? `?${params}` : ''}`);
  }

  async getViewerTask(taskId: string): Promise<ViewerTask> {
    return this.get(`/viewer/tasks/${taskId}`);
  }

  async updateTaskStatus(taskId: string, status: string): Promise<ViewerTask> {
    return this.put(`/viewer/tasks/${taskId}/status`, { status });
  }

  async addTaskComment(taskId: string, comment: string): Promise<ViewerTask> {
    return this.post(`/viewer/tasks/${taskId}/comments`, { message: comment });
  }

  async downloadTaskAttachment(taskId: string, attachmentId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/viewer/tasks/${taskId}/attachments/${attachmentId}/download`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Download failed: ${response.statusText}`);
    }

    return response.blob();
  }

  // Documents
  async getViewerDocuments(filters?: {
    category?: string;
    tags?: string[];
    search?: string;
    projectId?: string;
    favorites?: boolean;
    page?: number;
    limit?: number;
  }): Promise<{ documents: ViewerDocument[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/viewer/documents${params ? `?${params}` : ''}`);
  }

  async getViewerDocument(documentId: string): Promise<ViewerDocument> {
    return this.get(`/viewer/documents/${documentId}`);
  }

  async downloadDocument(documentId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/viewer/documents/${documentId}/download`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Download failed: ${response.statusText}`);
    }

    return response.blob();
  }

  async toggleDocumentFavorite(documentId: string): Promise<ViewerDocument> {
    return this.put(`/viewer/documents/${documentId}/favorite`);
  }

  async getDocumentCategories(): Promise<Array<{
    category: string;
    count: number;
  }>> {
    return this.get('/viewer/documents/categories');
  }

  // Notifications
  async getViewerNotifications(filters?: {
    type?: string;
    read?: boolean;
    page?: number;
    limit?: number;
  }): Promise<{ notifications: ViewerNotification[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/viewer/notifications${params ? `?${params}` : ''}`);
  }

  async markNotificationRead(notificationId: string): Promise<void> {
    return this.put(`/viewer/notifications/${notificationId}/read`);
  }

  async markAllNotificationsRead(): Promise<void> {
    return this.put('/viewer/notifications/read-all');
  }

  async deleteNotification(notificationId: string): Promise<void> {
    return this.delete(`/viewer/notifications/${notificationId}`);
  }

  // Calendar and Schedule
  async getViewerCalendar(startDate: string, endDate: string): Promise<{
    tasks: Array<{
      id: string;
      title: string;
      type: 'task' | 'deadline' | 'meeting';
      startDate: string;
      endDate?: string;
      priority: string;
      status: string;
      projectId?: string;
      projectName?: string;
    }>;
    deadlines: Array<{
      id: string;
      title: string;
      dueDate: string;
      priority: string;
      projectId: string;
      projectName: string;
    }>;
    meetings: Array<{
      id: string;
      title: string;
      description: string;
      startDate: string;
      endDate: string;
      location?: string;
      attendees: Array<{
        id: string;
        name: string;
        avatar?: string;
      }>;
    }>;
  }> {
    const params = new URLSearchParams({ startDate, endDate }).toString();
    return this.get(`/viewer/calendar?${params}`);
  }

  // Search
  async searchViewerContent(query: string, filters?: {
    type?: 'projects' | 'tasks' | 'documents' | 'all';
    projectId?: string;
    dateRange?: {
      startDate: string;
      endDate: string;
    };
  }): Promise<{
    projects: ViewerProject[];
    tasks: ViewerTask[];
    documents: ViewerDocument[];
    total: number;
  }> {
    const params = new URLSearchParams({ query, ...filters } as any).toString();
    return this.get(`/viewer/search?${params}`);
  }

  // Activity Feed
  async getActivityFeed(filters?: {
    type?: string;
    projectId?: string;
    limit?: number;
  }): Promise<Array<{
    id: string;
    type: string;
    message: string;
    data?: any;
    timestamp: string;
    user: {
      id: string;
      name: string;
      avatar?: string;
    };
  }>> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/viewer/activity${params ? `?${params}` : ''}`);
  }

  // Profile and Settings
  async getViewerProfile(): Promise<{
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    avatar?: string;
    bio?: string;
    skills: string[];
    preferences: {
      theme: string;
      language: string;
      timezone: string;
      emailNotifications: boolean;
      pushNotifications: boolean;
    };
    stats: {
      projectsCompleted: number;
      tasksCompleted: number;
      averageCompletionTime: number;
      onTimeDeliveryRate: number;
    };
  }> {
    return this.get('/viewer/profile');
  }

  async updateViewerProfile(profileData: {
    name?: string;
    bio?: string;
    skills?: string[];
    preferences?: {
      theme?: string;
      language?: string;
      timezone?: string;
      emailNotifications?: boolean;
      pushNotifications?: boolean;
    };
  }): Promise<void> {
    return this.put('/viewer/profile', profileData);
  }

  async uploadAvatar(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('avatar', file);

    const response = await fetch(`${this.baseUrl}/viewer/profile/avatar`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    return response.json();
  }

  // Help and Support
  async getHelpArticles(category?: string): Promise<Array<{
    id: string;
    title: string;
    category: string;
    content: string;
    tags: string[];
    updatedAt: string;
  }>> {
    const params = category ? `?category=${category}` : '';
    return this.get(`/viewer/help${params}`);
  }

  async getHelpArticle(articleId: string): Promise<{
    id: string;
    title: string;
    category: string;
    content: string;
    tags: string[];
    updatedAt: string;
    relatedArticles: Array<{
      id: string;
      title: string;
      category: string;
    }>;
  }> {
    return this.get(`/viewer/help/${articleId}`);
  }

  async submitSupportTicket(ticketData: {
    subject: string;
    description: string;
    category: string;
    priority: 'low' | 'medium' | 'high';
    attachments?: File[];
  }): Promise<{ ticketId: string; status: string }> {
    const formData = new FormData();
    formData.append('subject', ticketData.subject);
    formData.append('description', ticketData.description);
    formData.append('category', ticketData.category);
    formData.append('priority', ticketData.priority);

    if (ticketData.attachments) {
      ticketData.attachments.forEach((file, index) => {
        formData.append(`attachment_${index}`, file);
      });
    }

    const response = await fetch(`${this.baseUrl}/viewer/support/tickets`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Ticket submission failed: ${response.statusText}`);
    }

    return response.json();
  }

  async getSupportTickets(): Promise<Array<{
    id: string;
    subject: string;
    category: string;
    priority: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    responses: Array<{
      id: string;
      message: string;
      respondedBy: string;
      respondedAt: string;
      isSupport: boolean;
    }>;
  }>> {
    return this.get('/viewer/support/tickets');
  }
}
