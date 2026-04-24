import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import RoleGuard from './guards/RoleGuard';
import Layout from './components/layout/Layout';
import Dashboard from './pages/dashboard/Dashboard';
import AdminPanel from './pages/admin/AdminPanel';
import FinanceDashboard from './pages/finance/FinanceDashboard';
import SAPIntegration from './pages/sap/SAPIntegration';
import LoginPage from './pages/login/LoginPage';
// Super Admin pages
import { SuperAdminDashboard } from './pages/super-admin';
import { OrganizationManagement } from './pages/super-admin/organizations';
import { CompanyManagement } from './pages/super-admin/companies';
import { CostCategories } from './pages/super-admin/cost-categories';
import { KPIDefinitions } from './pages/super-admin/kpi-definitions';
import { CompanyAdmins } from './pages/super-admin/company-admins';
// Finance pages
import { BudgetManagement } from './pages/finance/BudgetManagement';
// SAP pages
import { SyncManagement } from './pages/sap/SyncManagement';
// Manager pages
import { TeamManagement } from './pages/manager/TeamManagement';
// Viewer pages
import { TaskView } from './pages/viewer/TaskView';
import './App.css';

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/admin"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <AdminPanel />
            </RoleGuard>
          }
        />
        <Route
          path="/finance"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'FINANCE_MANAGER', 'SAP']}>
              <FinanceDashboard />
            </RoleGuard>
          }
        />
        <Route
          path="/sap"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'FINANCE_MANAGER', 'SAP']}>
              <SAPIntegration />
            </RoleGuard>
          }
        />
        <Route
          path="/super-admin"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <SuperAdminDashboard />
            </RoleGuard>
          }
        />
        {/* Super Admin Individual Components */}
        <Route
          path="/super-admin/organizations"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <OrganizationManagement />
            </RoleGuard>
          }
        />
        <Route
          path="/super-admin/companies"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <CompanyManagement />
            </RoleGuard>
          }
        />
        <Route
          path="/super-admin/cost-categories"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <CostCategories />
            </RoleGuard>
          }
        />
        <Route
          path="/super-admin/kpi-definitions"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <KPIDefinitions />
            </RoleGuard>
          }
        />
        <Route
          path="/super-admin/company-admins"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <CompanyAdmins />
            </RoleGuard>
          }
        />
        {/* Finance Role Routes */}
        <Route
          path="/budget-management"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'FINANCE_MANAGER']}>
              <BudgetManagement />
            </RoleGuard>
          }
        />
        {/* SAP Role Routes */}
        <Route
          path="/sync-management"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'SAP']}>
              <SyncManagement />
            </RoleGuard>
          }
        />
        {/* Manager Role Routes */}
        <Route
          path="/team-management"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'MANAGER']}>
              <TeamManagement />
            </RoleGuard>
          }
        />
        {/* Viewer Role Routes */}
        <Route
          path="/tasks"
          element={
            <RoleGuard allowedRoles={[ 'FINANCE_MANAGER', 'SAP', 'MANAGER', 'VIEWER']}>
              <TaskView />
            </RoleGuard>
          }
        />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
