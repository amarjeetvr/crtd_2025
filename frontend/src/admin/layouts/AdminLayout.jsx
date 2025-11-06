import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Outlet, useLocation } from "react-router-dom";

const pageConfig = {
  dashboard: {
    path: "/admin/dashboard",
    title: "Admin Dashboard",
    subtitle: "Overview of your platform",
  },
  referencecode: {
    path: "/admin/referenceCode",
    title: "Reference Code Status",
    subtitle: "Overview of reference code updates",
  },
  analytics: {
    path: "/admin/analytics",
    title: "Analytics",
    subtitle: "Predictive growth analytics",
  },
  payment: {
    path: "/admin/PaymentDashboard",
    title: "Payment Management",
    subtitle: "Monitor transactions and revenue",
  },
  ticketsraised: {
    path: "/admin/ticket",
    title: "Ticket Management",
    subtitle: "Manage and monitor all platform users",
  },
  notification: {
    path: "/admin/notification",
    title: "Notifications",
    subtitle: "Manage and monitor all system notifications",
  },
  emailwhatsappnotifications: {
    path: "/admin/EmailwhatsappNotifications",
    title: "Email / WhatsApp Notification",
    subtitle: "Manage and monitor all system notifications",
  },
  usermanagement: {
    path: "/admin/users",
    title: "User Management",
    subtitle: "Manage and monitor all platform users",
  },
  webupdate: {
    path: "/admin/web-update",
    title: "Website Updates",
    subtitle: "Overview of website content updates",
  },
  careerguidanceupdate: {
    path: "/admin/careerguidanceupdate",
    title: "Career Guidance Update",
    subtitle: "Comprehensive management of career guidance system",
  },
  jobmanagement: {
    path: "/admin/jobmanagement",
    title: "Job Management",
    subtitle: "Manage and monitor all job",
  },
  applications: {
    path: "/admin/applications",
    title: "Application Management",
    subtitle: "Review and manage job applications",
  },
  membership: {
    path: "/admin/membership",
    title: "Membership Plan",
    subtitle: "Overview of website content updates",
  },
  rolespermission: {
    path: "/admin/roles",
    title: "Roles and Permissions",
    subtitle: "Assign, customize, and manage user access",
  },
  contactinquiry: {
    path: "/admin/contact",
    title: "Contact Inquiry",
    subtitle: "Manage and track all user contact inquiries in one place.",
  },
  settings: {
    path: "/admin/settings",
    title: "Settings",
    subtitle: "Customize your settings.",
  },
};

const defaultTopbarInfo = { title: "Admin Panel", subtitle: "Manage your platform" };

const AdminLayout = () => {
  const location = useLocation();
  const [topbarInfo, setTopbarInfo] = useState(defaultTopbarInfo);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);
  const [showTopbar, setShowTopbar] = useState(true);

  // Update topbar when route changes
  useEffect(() => {
    const match = Object.values(pageConfig).find((cfg) =>
      location.pathname.includes(cfg.path)
    );
    
    setTopbarInfo(match || defaultTopbarInfo);
     setShowTopbar(true);
  }, [location.pathname]);

  // Update topbar when sidebar item is clicked
  // Accept either a pageConfig key (e.g. 'dashboard') or a path string (e.g. '/admin/dashboard')
  const handleSidebarClick = (item) => {
    let info = defaultTopbarInfo;
    if (typeof item === 'string') {
      // if item matches a known key in pageConfig
      if (pageConfig[item]) {
        info = pageConfig[item];
      } else {
        // try to resolve by path (some callers may pass the route path)
        const byPath = Object.values(pageConfig).find(cfg => item.includes(cfg.path) || cfg.path === item);
        if (byPath) info = byPath;
      }
    }
    setTopbarInfo(info);
    setShowTopbar(true);
  };

  // Toggle sidebar collapse state
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar 
        onItemClick={handleSidebarClick} 
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={toggleSidebar}
      />

      <div 
        className={`flex flex-col h-screen overflow-hidden transition-all duration-300 
          // isSidebarCollapsed ? 'ml-20' : 'ml-64'
        `}
        style={{ width: isSidebarCollapsed ? 'calc(100% - 81px)' : 'calc(100% - 289px)' }}
      >
       {showTopbar && (
          <Topbar 
            title={topbarInfo.title} 
            subtitle={topbarInfo.subtitle} 
            isSidebarCollapsed={isSidebarCollapsed}
            toggleSidebar={toggleSidebar}
          />
        )}
        <main className="overflow-y-auto">
          <Outlet context={{ setShowTopbar }} />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;