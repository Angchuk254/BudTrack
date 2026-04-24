import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import type { UserRole } from "../../types/role";
import { useState, useEffect, useRef } from "react";
import "./Layout.css";
interface LayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS: { label: string; path: string; roles: UserRole[] }[] = [
 
  // {
  //   label: "SAP",
  //   path: "/sap",
  //   roles: ["SUPER_ADMIN", "FINANCE_MANAGER", "SAP"],
  // },
  {
    label: "Dashboard",
    path: "/super-admin",
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Create Organizations",
    path: "/super-admin/organizations",
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Create Companies",
    path: "/super-admin/companies",
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Cost Categories",
    path: "/super-admin/cost-categories",
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "KPI Definitions",
    path: "/super-admin/kpi-definitions",
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Assign Admins",
    path: "/super-admin/company-admins",
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Budget Management",
    path: "/budget-management",
    roles: ["SUPER_ADMIN", "FINANCE_MANAGER"],
  },
  // {
  //   label: "Sync Management",
  //   path: "/sync-management",
  //   roles: ["SUPER_ADMIN", "SAP"],
  // },
  // {
  //   label: "Team Management",
  //   path: "/team-management",
  //   roles: ["SUPER_ADMIN", "MANAGER"],
  // },
  {
    label: "Tasks",
    path: "/tasks",
    roles: [ "FINANCE_MANAGER", "SAP", "MANAGER", "VIEWER"],
  },
];

export default function Layout({ children }: LayoutProps) {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  const visibleLinks = NAV_LINKS.filter((link) =>
    user ? link.roles.includes(user.role) : false,
  );

  const handleRoleChange = (role: UserRole) => {
    switchRole(role);
    navigate("/");
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  useEffect(() => {
    // Close mobile menu when route changes
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    // Handle window resize
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Close profile dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

  return (
    <div className={`layout-wrapper ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={toggleMobileMenu} />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        {/* Mobile Close Button */}
        <button className="mobile-close-btn" onClick={toggleMobileMenu}>
          <span className="close-icon">×</span>
        </button>
        
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-text">
              <span className="logo-biorad primary">Biorad</span>
              <span className={`logo-medisys secondary ${sidebarCollapsed ? 'collapsed' : ''}`}> Medisys</span>
            </span>
          </div>
          {/* Desktop Toggle Button - Hide when collapsed */}
          {!sidebarCollapsed && (
            <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
              <span className="toggle-icon">←</span>
            </button>
          )}
        </div>
        
        <nav className="sidebar-nav">
          {visibleLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              title={sidebarCollapsed ? link.label : ''}
            >
              <span className="nav-icon">
                {link.path === "/" && <i className="bi bi-speedometer mx-2"></i>}
                {link.path === "/finance" && <i className="bi bi-bank mx-2"></i>}
                {link.path === "/sap" && <i className="bi bi-arrow-repeat mx-2"></i>}
                {link.path === "/admin" && <i className="bi bi-person-circle mx-2"></i>}
                {link.path === "/super-admin" && <i className="bi bi-grid-3x3-gap mx-2"></i>}
                {link.path === "/super-admin/organizations" && <i className="bi bi-diagram-3 mx-2"></i>}
                {link.path === "/super-admin/companies" && <i className="bi bi-shop mx-2"></i>}
                {link.path === "/super-admin/cost-categories" && <i className="bi bi-folder mx-2"></i>}
                {link.path === "/super-admin/kpi-definitions" && <i className="bi bi-graph-up mx-2"></i>}
                {link.path === "/super-admin/company-admins" && <i className="bi bi-people mx-2"></i>}
                {link.path === "/budget-management" && <i className="bi bi-currency-dollar mx-2"></i>}
                {link.path === "/sync-management" && <i className="bi bi-arrow-left-right mx-2"></i>}
                {link.path === "/team-management" && <i className="bi bi-people-fill mx-2"></i>}
                {link.path === "/tasks" && <i className="bi bi-check2-square mx-2"></i>}
              </span>
              <span className={`nav-label ${sidebarCollapsed ? 'collapsed' : ''}`}>
                {link.label}
              </span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Top Header */}
        <header className="top-header">
          <div className="header-left">
            {/* Desktop/Tablet Hamburger - Show when sidebar collapsed */}
            {sidebarCollapsed && (
              <button className="desktop-hamburger" onClick={toggleSidebar}>
                <i className="bi bi-list"></i>
              </button>
            )}
            {/* Mobile Hamburger Menu */}
            <button className="mobile-hamburger" onClick={toggleMobileMenu}>
              <i className="bi bi-list"></i>
            </button>
            <h1 className="page-title">Welcome back, {user?.name}!</h1>
          </div>
          
          <div className="header-right">
            <div className="profile-dropdown" ref={profileDropdownRef}>
              <button className="profile-btn" onClick={toggleProfileDropdown}>
                <div className="user-avatar">
                  <span className="avatar-text">{user?.name?.charAt(0) || 'U'}</span>
                </div>
                {/* <div className="user-details">
                  <div className="user-name">{user?.name}</div>
                  <div className="user-role">{user?.role?.replace(/_/g, ' ')}</div>
                </div>
                <i className="bi bi-chevron-down profile-arrow"></i> */}
              </button>
              
              {profileDropdownOpen && (
                <div className="profile-dropdown-menu">
                  <div className="dropdown-header">
                    <div className="dropdown-user-info">
                      {/* <div className="dropdown-avatar">
                        <span className="avatar-text">{user?.name?.charAt(0) || 'U'}</span>
                      </div> */}
                      <div className="dropdown-user-details p-1">
                        <div className="dropdown-user-name">{user?.name}</div>
                        <div className="dropdown-user-role">{user?.role?.replace(/_/g, ' ')}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="dropdown-divider"></div>
                  
                  <div className="dropdown-section">
                    <div className="dropdown-label">Switch Role</div>
                    <div className="role-dropdown">
                      <select
                        value={user?.role}
                        onChange={(e) => handleRoleChange(e.target.value as UserRole)}
                        className="role-select"
                      >
                        <option value="SUPER_ADMIN">Super Admin</option>
                        <option value="FINANCE_MANAGER">Finance Manager</option>
                        <option value="SAP">SAP</option>
                        <option value="MANAGER">Manager</option>
                        <option value="VIEWER">Viewer</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="dropdown-divider"></div>
                  
                  <button onClick={logout} className="dropdown-logout-btn">
                    <i className="bi bi-box-arrow-right"></i>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
