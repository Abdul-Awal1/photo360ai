// src/app/superadmin/page.tsx
"use client"; // Essential for using useState and other client-side hooks

import DashboardLayout from "@/components/SuperAdmin/layouts/DashboardLayout"; // Using your provided path
import AuditLogsSection from "@/components/SuperAdmin/sections/ AuditLogsSection";
import AnnouncementsSection from "@/components/SuperAdmin/sections/AnnouncementsSection";
import GlobalSettings from "@/components/SuperAdmin/sections/GlobalSettings";
import OverviewDashboard from "@/components/SuperAdmin/sections/OverviewDashboard";
import Packages from "@/components/SuperAdmin/sections/Packages";
import SecurityCenter from "@/components/SuperAdmin/sections/SecurityCenter";
import SystemMonitoring from "@/components/SuperAdmin/sections/SystemMonitoring";
import TenantManagement from "@/components/SuperAdmin/sections/TenantManagement";
import UserManagement from "@/components/SuperAdmin/sections/UserManagement";
import React, { useState } from "react";

// Import your section components (you'll create these next)



const SuperAdmin: React.FC = () => {
  // State to keep track of the currently active section
  const [activeSection, setActiveSection] = useState('overview'); // Default to 'overview'

  // Function to render the correct content component based on activeSection
  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewDashboard />;
        case 'packages':
        return <Packages />;
      case 'users':
        return <UserManagement />;
      case 'tenants':
        return <TenantManagement />;
      case 'monitoring':
        return <SystemMonitoring />;
      case 'settings':
        return <GlobalSettings/>;
      case 'audit-logs':
        return <AuditLogsSection />;
      case 'security':
        return <SecurityCenter/>;
      case 'announcements':
        return <AnnouncementsSection />;
      default:
        return <OverviewDashboard />; // Fallback
    }
  };

  return (
    // Pass activeSection and setActiveSection as props to DashboardLayout
    // And render the current section content as children
    <DashboardLayout activeSection={activeSection} setActiveSection={setActiveSection}>
      {renderContent()}
    </DashboardLayout>
  );
};

export default SuperAdmin;