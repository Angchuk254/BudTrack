import { useState } from 'react';
import { ViewerApi } from '../../services/api/viewerApi';

export const useViewer = () => {
  const [api] = useState(() => new ViewerApi());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dashboard
  const getViewerDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerDashboard();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Projects
  const getViewerProjects = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerProjects(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getViewerProject = async (projectId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerProject(projectId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getProjectDocuments = async (projectId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getProjectDocuments(projectId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch project documents');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const downloadProjectDocument = async (projectId: string, documentId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.downloadProjectDocument(projectId, documentId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download document');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Tasks
  const getViewerTasks = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerTasks(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tasks');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getViewerTask = async (taskId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerTask(taskId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch task');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTaskStatus = async (taskId: string, status: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateTaskStatus(taskId, status);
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

  const downloadTaskAttachment = async (taskId: string, attachmentId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.downloadTaskAttachment(taskId, attachmentId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download attachment');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Documents
  const getViewerDocuments = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerDocuments(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch documents');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getViewerDocument = async (documentId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerDocument(documentId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch document');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const downloadDocument = async (documentId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.downloadDocument(documentId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download document');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const toggleDocumentFavorite = async (documentId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.toggleDocumentFavorite(documentId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle document favorite');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getDocumentCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getDocumentCategories();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch document categories');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Notifications
  const getViewerNotifications = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerNotifications(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch notifications');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const markNotificationRead = async (notificationId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.markNotificationRead(notificationId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mark notification as read');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.markAllNotificationsRead();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mark all notifications as read');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteNotification(notificationId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete notification');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Calendar and Schedule
  const getViewerCalendar = async (startDate: string, endDate: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerCalendar(startDate, endDate);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch calendar');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Search
  const searchViewerContent = async (query: string, filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.searchViewerContent(query, filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search content');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Activity Feed
  const getActivityFeed = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getActivityFeed(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch activity feed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Profile and Settings
  const getViewerProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getViewerProfile();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch profile');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateViewerProfile = async (profileData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateViewerProfile(profileData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const uploadAvatar = async (file: File) => {
    try {
      setLoading(true);
      setError(null);
      return await api.uploadAvatar(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload avatar');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Help and Support
  const getHelpArticles = async (category?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getHelpArticles(category);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch help articles');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getHelpArticle = async (articleId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getHelpArticle(articleId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch help article');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const submitSupportTicket = async (ticketData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.submitSupportTicket(ticketData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit support ticket');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSupportTickets = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getSupportTickets();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch support tickets');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    loading,
    error,
    
    // Dashboard
    getViewerDashboard,
    
    // Projects
    getViewerProjects,
    getViewerProject,
    getProjectDocuments,
    downloadProjectDocument,
    
    // Tasks
    getViewerTasks,
    getViewerTask,
    updateTaskStatus,
    addTaskComment,
    downloadTaskAttachment,
    
    // Documents
    getViewerDocuments,
    getViewerDocument,
    downloadDocument,
    toggleDocumentFavorite,
    getDocumentCategories,
    
    // Notifications
    getViewerNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    
    // Calendar and Schedule
    getViewerCalendar,
    
    // Search
    searchViewerContent,
    
    // Activity Feed
    getActivityFeed,
    
    // Profile and Settings
    getViewerProfile,
    updateViewerProfile,
    uploadAvatar,
    
    // Help and Support
    getHelpArticles,
    getHelpArticle,
    submitSupportTicket,
    getSupportTickets,
  };
};
