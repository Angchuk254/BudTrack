import { useState } from 'react';
import { FinanceApi } from '../../services/api/financeApi';

export const useFinance = () => {
  const [api] = useState(() => new FinanceApi());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Budget Management
  const getBudgets = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getBudgets(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch budgets');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createBudget = async (budgetData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createBudget(budgetData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create budget');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateBudget = async (budgetId: string, budgetData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateBudget(budgetId, budgetData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update budget');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const approveBudget = async (budgetId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.approveBudget(budgetId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to approve budget');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const suspendBudget = async (budgetId: string, reason?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.suspendBudget(budgetId, reason);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to suspend budget');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteBudget = async (budgetId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteBudget(budgetId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete budget');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Transaction Management
  const getTransactions = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getTransactions(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch transactions');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createTransaction = async (transactionData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createTransaction(transactionData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTransaction = async (transactionId: string, transactionData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateTransaction(transactionId, transactionData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const approveTransaction = async (transactionId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.approveTransaction(transactionId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to approve transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const rejectTransaction = async (transactionId: string, reason?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.rejectTransaction(transactionId, reason);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reject transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteTransaction = async (transactionId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteTransaction(transactionId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const uploadTransactionAttachment = async (transactionId: string, file: File) => {
    try {
      setLoading(true);
      setError(null);
      return await api.uploadTransactionAttachment(transactionId, file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload attachment');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Financial Reports
  const getReports = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getReports(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch reports');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const generateReport = async (reportData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.generateReport(reportData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate report');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = async (reportId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.downloadReport(reportId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download report');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteReport = async (reportId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteReport(reportId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete report');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Invoice Management
  const getInvoices = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getInvoices(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch invoices');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createInvoice = async (invoiceData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createInvoice(invoiceData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create invoice');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateInvoice = async (invoiceId: string, invoiceData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateInvoice(invoiceId, invoiceData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update invoice');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const markInvoicePaid = async (invoiceId: string, paymentData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.markInvoicePaid(invoiceId, paymentData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mark invoice as paid');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cancelInvoice = async (invoiceId: string, reason?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.cancelInvoice(invoiceId, reason);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel invoice');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Expense Categories
  const getExpenseCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      return await api.getExpenseCategories();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch expense categories');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createExpenseCategory = async (categoryData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.createExpenseCategory(categoryData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create expense category');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateExpenseCategory = async (categoryId: string, categoryData: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.updateExpenseCategory(categoryId, categoryData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update expense category');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteExpenseCategory = async (categoryId: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.deleteExpenseCategory(categoryId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete expense category');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Financial Analytics
  const getFinancialDashboard = async (timeRange?: string) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getFinancialDashboard(timeRange);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch financial dashboard');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getBudgetComparison = async (budgetIds: string[]) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getBudgetComparison(budgetIds);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch budget comparison');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getCashFlow = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.getCashFlow(filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch cash flow');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Export functionality
  const exportBudgets = async (format: 'excel' | 'csv', filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.exportBudgets(format, filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export budgets');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const exportTransactions = async (format: 'excel' | 'csv', filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      return await api.exportTransactions(format, filters);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export transactions');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    loading,
    error,
    
    // Budget Management
    getBudgets,
    createBudget,
    updateBudget,
    approveBudget,
    suspendBudget,
    deleteBudget,
    
    // Transaction Management
    getTransactions,
    createTransaction,
    updateTransaction,
    approveTransaction,
    rejectTransaction,
    deleteTransaction,
    uploadTransactionAttachment,
    
    // Financial Reports
    getReports,
    generateReport,
    downloadReport,
    deleteReport,
    
    // Invoice Management
    getInvoices,
    createInvoice,
    updateInvoice,
    markInvoicePaid,
    cancelInvoice,
    
    // Expense Categories
    getExpenseCategories,
    createExpenseCategory,
    updateExpenseCategory,
    deleteExpenseCategory,
    
    // Financial Analytics
    getFinancialDashboard,
    getBudgetComparison,
    getCashFlow,
    
    // Export functionality
    exportBudgets,
    exportTransactions,
  };
};
