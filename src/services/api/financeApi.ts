import { BaseApi } from './sharedApi';

export interface Budget {
  id: string;
  name: string;
  department: string;
  allocatedAmount: number;
  spentAmount: number;
  remainingAmount: number;
  fiscalYear: string;
  status: 'active' | 'completed' | 'suspended';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  approvedBy?: string;
}

export interface Transaction {
  id: string;
  budgetId: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  createdBy: string;
  approvedBy?: string;
  attachments?: string[];
}

export interface FinancialReport {
  id: string;
  title: string;
  type: 'monthly' | 'quarterly' | 'annual' | 'custom';
  period: {
    startDate: string;
    endDate: string;
  };
  generatedAt: string;
  generatedBy: string;
  status: 'generating' | 'completed' | 'failed';
  fileUrl?: string;
  summary: {
    totalIncome: number;
    totalExpenses: number;
    netIncome: number;
    budgetUtilization: number;
  };
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  vendor: string;
  amount: number;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  lineItems: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  createdAt: string;
  createdBy: string;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  description: string;
  budgetLimit?: number;
  currentSpend: number;
  parentCategory?: string;
  isActive: boolean;
}

// Finance Manager specific API methods
export class FinanceApi extends BaseApi {
  // Budget Management
  async getBudgets(filters?: {
    department?: string;
    fiscalYear?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ budgets: Budget[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/finance/budgets${params ? `?${params}` : ''}`);
  }

  async createBudget(budgetData: Omit<Budget, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>): Promise<Budget> {
    return this.post('/finance/budgets', budgetData);
  }

  async updateBudget(budgetId: string, budgetData: Partial<Budget>): Promise<Budget> {
    return this.put(`/finance/budgets/${budgetId}`, budgetData);
  }

  async approveBudget(budgetId: string): Promise<Budget> {
    return this.put(`/finance/budgets/${budgetId}/approve`);
  }

  async suspendBudget(budgetId: string, reason?: string): Promise<Budget> {
    return this.put(`/finance/budgets/${budgetId}/suspend`, { reason });
  }

  async deleteBudget(budgetId: string): Promise<void> {
    return this.delete(`/finance/budgets/${budgetId}`);
  }

  // Transaction Management
  async getTransactions(filters?: {
    budgetId?: string;
    type?: string;
    category?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{ transactions: Transaction[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/finance/transactions${params ? `?${params}` : ''}`);
  }

  async createTransaction(transactionData: Omit<Transaction, 'id' | 'createdBy'>): Promise<Transaction> {
    return this.post('/finance/transactions', transactionData);
  }

  async updateTransaction(transactionId: string, transactionData: Partial<Transaction>): Promise<Transaction> {
    return this.put(`/finance/transactions/${transactionId}`, transactionData);
  }

  async approveTransaction(transactionId: string): Promise<Transaction> {
    return this.put(`/finance/transactions/${transactionId}/approve`);
  }

  async rejectTransaction(transactionId: string, reason?: string): Promise<Transaction> {
    return this.put(`/finance/transactions/${transactionId}/reject`, { reason });
  }

  async deleteTransaction(transactionId: string): Promise<void> {
    return this.delete(`/finance/transactions/${transactionId}`);
  }

  async uploadTransactionAttachment(transactionId: string, file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`${this.baseUrl}/finance/transactions/${transactionId}/attachments`, {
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

  // Financial Reports
  async getReports(filters?: {
    type?: string;
    period?: string;
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<{ reports: FinancialReport[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/finance/reports${params ? `?${params}` : ''}`);
  }

  async generateReport(reportData: {
    title: string;
    type: string;
    period: { startDate: string; endDate: string };
    includeCharts?: boolean;
    format?: 'pdf' | 'excel';
  }): Promise<FinancialReport> {
    return this.post('/finance/reports/generate', reportData);
  }

  async downloadReport(reportId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/finance/reports/${reportId}/download`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Download failed: ${response.statusText}`);
    }

    return response.blob();
  }

  async deleteReport(reportId: string): Promise<void> {
    return this.delete(`/finance/reports/${reportId}`);
  }

  // Invoice Management
  async getInvoices(filters?: {
    vendor?: string;
    status?: string;
    dueDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{ invoices: Invoice[]; total: number; page: number; totalPages: number }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/finance/invoices${params ? `?${params}` : ''}`);
  }

  async createInvoice(invoiceData: Omit<Invoice, 'id' | 'createdAt' | 'createdBy'>): Promise<Invoice> {
    return this.post('/finance/invoices', invoiceData);
  }

  async updateInvoice(invoiceId: string, invoiceData: Partial<Invoice>): Promise<Invoice> {
    return this.put(`/finance/invoices/${invoiceId}`, invoiceData);
  }

  async markInvoicePaid(invoiceId: string, paymentData: {
    paymentDate: string;
    amount: number;
    method: string;
    reference?: string;
  }): Promise<Invoice> {
    return this.put(`/finance/invoices/${invoiceId}/paid`, paymentData);
  }

  async cancelInvoice(invoiceId: string, reason?: string): Promise<Invoice> {
    return this.put(`/finance/invoices/${invoiceId}/cancel`, { reason });
  }

  // Expense Categories
  async getExpenseCategories(): Promise<ExpenseCategory[]> {
    return this.get('/finance/categories');
  }

  async createExpenseCategory(categoryData: Omit<ExpenseCategory, 'id' | 'currentSpend'>): Promise<ExpenseCategory> {
    return this.post('/finance/categories', categoryData);
  }

  async updateExpenseCategory(categoryId: string, categoryData: Partial<ExpenseCategory>): Promise<ExpenseCategory> {
    return this.put(`/finance/categories/${categoryId}`, categoryData);
  }

  async deleteExpenseCategory(categoryId: string): Promise<void> {
    return this.delete(`/finance/categories/${categoryId}`);
  }

  // Financial Analytics
  async getFinancialDashboard(timeRange?: string): Promise<{
    totalBudget: number;
    totalSpent: number;
    remainingBudget: number;
    budgetUtilization: number;
    pendingTransactions: number;
    overdueInvoices: number;
    monthlyTrend: Array<{
      month: string;
      budget: number;
      spent: number;
    }>;
    topDepartments: Array<{
      department: string;
      budget: number;
      spent: number;
      utilization: number;
    }>;
    expenseBreakdown: Array<{
      category: string;
      amount: number;
      percentage: number;
    }>;
  }> {
    const params = timeRange ? `?range=${timeRange}` : '';
    return this.get(`/finance/dashboard${params}`);
  }

  async getBudgetComparison(budgetIds: string[]): Promise<Array<{
    budgetId: string;
    name: string;
    allocated: number;
    spent: number;
    remaining: number;
    utilization: number;
    variance: number;
  }>> {
    return this.post('/finance/budgets/compare', { budgetIds });
  }

  async getCashFlow(filters?: {
    startDate: string;
    endDate: string;
    type?: string;
  }): Promise<{
    inflow: Array<{ date: string; amount: number; source: string }>;
    outflow: Array<{ date: string; amount: number; category: string }>;
    netFlow: Array<{ date: string; amount: number }>;
    summary: {
      totalInflow: number;
      totalOutflow: number;
      netFlow: number;
    };
  }> {
    const params = new URLSearchParams(filters as any).toString();
    return this.get(`/finance/cash-flow${params ? `?${params}` : ''}`);
  }

  // Export functionality
  async exportBudgets(format: 'excel' | 'csv', filters?: any): Promise<Blob> {
    const params = new URLSearchParams({ format, ...filters }).toString();
    const response = await fetch(`${this.baseUrl}/finance/budgets/export?${params}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`);
    }

    return response.blob();
  }

  async exportTransactions(format: 'excel' | 'csv', filters?: any): Promise<Blob> {
    const params = new URLSearchParams({ format, ...filters }).toString();
    const response = await fetch(`${this.baseUrl}/finance/transactions/export?${params}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`);
    }

    return response.blob();
  }
}
