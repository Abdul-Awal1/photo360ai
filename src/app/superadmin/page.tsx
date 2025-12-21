"use client";

import BulkEmailTable from "@/BulkEmailTable";
import InstagramInboxAutomation from "@/components/Instagram/InstagramInboxAutomation";
import InstagramPostAutomation from "@/components/Instagram/InstagramPostAutomation";
import InboxAutomation from "@/components/Messenger/InboxAutomation";
import OrderManagementComponent from "@/components/OrderManagement/OrderManagementComponent";
import DashboardLayout from "@/components/SuperAdmin/layouts/DashboardLayout";
import AuditLogsSection from "@/components/SuperAdmin/sections/ AuditLogsSection";
import AnnouncementsSection from "@/components/SuperAdmin/sections/AnnouncementsSection";
import Blog from "@/components/SuperAdmin/sections/Blog";
import Comments from "@/components/SuperAdmin/sections/Comments";
import ContactUs from "@/components/SuperAdmin/sections/ContactUs";
import GlobalSettings from "@/components/SuperAdmin/sections/GlobalSettings";
import HelpAndSupport from "@/components/SuperAdmin/sections/HelpAndSupport";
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
import TelegramInboxAutomation from "@/components/Telegram/TelegramInboxAutomation";
import WhatsappAutomation from "@/components/Whatsapp/WhatsAppAutomation";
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
      case "inbox_automation":
        return <InboxAutomation />;
      case "whatsapp_automation":
        return <WhatsappAutomation />;
      case "instagram_post_automation":
        return <InstagramPostAutomation />;
      case "instagram_inbox_automation":
        return <InstagramInboxAutomation />;
      case "order-management":
        return <OrderManagementComponent />;
      case "telegram_inbox_automation":
        return <TelegramInboxAutomation />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <DashboardLayout
      activeSection={activeSection}
      setActiveSection={setActiveSection}
    >
      {/* {activeSection === "users" && (
        <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 px-4 py-3 rounded-lg relative mb-6 text-center shadow">
          <span>If you face any problem, </span>
          <button
            onClick={() => setActiveSection("help")}
            className="font-bold underline hover:text-blue-900 transition-colors"
          >
            click here for help.
          </button>
        </div>
      )} */}
      {renderContent()}
    </DashboardLayout>
  );
};

export default Page;
