"use client";

import BulkEmailTable from "@/BulkEmailTable";
import DashboardLayout from "@/components/SuperAdmin/layouts/DashboardLayout";
import AuditLogsSection from "@/components/SuperAdmin/sections/ AuditLogsSection";
import AnnouncementsSection from "@/components/SuperAdmin/sections/AnnouncementsSection";
import Blog from "@/components/SuperAdmin/sections/Blog";
import Comments from "@/components/SuperAdmin/sections/Comments";
import ContactUs from "@/components/SuperAdmin/sections/ContactUs";
import GlobalSettings from "@/components/SuperAdmin/sections/GlobalSettings";
import OverviewDashboard from "@/components/SuperAdmin/sections/OverviewDashboard";
import Packages from "@/components/SuperAdmin/sections/Packages";
import Pages from "@/components/SuperAdmin/sections/Pages";
import Posts from "@/components/SuperAdmin/sections/Posts";
import Promotion from "@/components/SuperAdmin/sections/Promotion";
import Replies from "@/components/SuperAdmin/sections/Replies";
import SecurityCenter from "@/components/SuperAdmin/sections/SecurityCenter";
import SystemMonitoring from "@/components/SuperAdmin/sections/SystemMonitoring";
import UpgradePlan from "@/components/SuperAdmin/sections/UpgradePlan";

import UserManagement from "@/components/SuperAdmin/sections/UserManagement";
import React, { useState } from "react";

const Page: React.FC = () => {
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
      // return <BulkEmailTable />;
      // case "audit-logs":
      //   return <Pages />;
      case "pages":
        return <Pages />;
      case "posts":
        return <Posts />;
      case "comments":
        return <Comments />;
      case "reply":
        return <Replies />;
      // case "announcements":
      //   return <AnnouncementsSection />;
      case "upgrade_plan":
        return <UpgradePlan />;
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

export default Page;
