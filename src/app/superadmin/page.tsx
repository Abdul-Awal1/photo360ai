"use client";

import DashboardLayout from "@/components/SuperAdmin/layouts/DashboardLayout";
import AuditLogsSection from "@/components/SuperAdmin/sections/ AuditLogsSection";
import AnnouncementsSection from "@/components/SuperAdmin/sections/AnnouncementsSection";
import Blog from "@/components/SuperAdmin/sections/Blog";
import ContactUs from "@/components/SuperAdmin/sections/ContactUs";
import GlobalSettings from "@/components/SuperAdmin/sections/GlobalSettings";
import OverviewDashboard from "@/components/SuperAdmin/sections/OverviewDashboard";
import Packages from "@/components/SuperAdmin/sections/Packages";
import Pages from "@/components/SuperAdmin/sections/Pages";
import Promotion from "@/components/SuperAdmin/sections/Promotion";
import SecurityCenter from "@/components/SuperAdmin/sections/SecurityCenter";
import SystemMonitoring from "@/components/SuperAdmin/sections/SystemMonitoring";

import UserManagement from "@/components/SuperAdmin/sections/UserManagement";
import React, { useState } from "react";

const SuperAdmin: React.FC = () => {
  const [activeSection, setActiveSection] = useState("overview");

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <OverviewDashboard />;
      case "packages":
        return <Packages />;
      case "users":
        return <UserManagement />;
      case "blog":
        return <Blog />;
      // case "monitoring":
      //   return <SystemMonitoring />;
      case "contactus":
        return <ContactUs />;
      // case "settings":
      //   return <GlobalSettings />;
      case "promotion":
        return <Promotion />;
      // case "audit-logs":
      //   return <Pages />;
      case "pages":
        return <Pages />;
      case "announcements":
        return <AnnouncementsSection />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <DashboardLayout
      activeSection={activeSection}
      setActiveSection={setActiveSection}
    >
      {renderContent()}
    </DashboardLayout>
  );
};

export default SuperAdmin;
