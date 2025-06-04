
"use client"; // Essential for using useState and other client-side hooks

import AdminDashboardLayout from "@/components/Admin/layouts/AdminDashboardLayout";
import ActivityLogs from "@/components/Admin/sections/ActivityLogs";
import AISettings from "@/components/Admin/sections/AISettings";
import AnalyticsComingSoon from "@/components/Admin/sections/AnalyticsComingSoon";
import CommentManagement from "@/components/Admin/sections/CommentManagement";
import DashboardOverview from "@/components/Admin/sections/DashboardOverview";
import InboxAutomation from "@/components/Admin/sections/InboxAutomation";
import NegativeCommentDetection from "@/components/Admin/sections/NegativeCommentDetection";
import PagesManagement from "@/components/Admin/sections/PagesManagement";
import React, { useState } from "react";



// Import your section components (you'll create these next)



const Dashboard: React.FC = () => {
  // State to keep track of the currently active section
  const [activeSection, setActiveSection] = useState('dashboardOverview'); // Default to 'overview'

  // Function to render the correct content component based on activeSection
  const renderContent = () => {
    switch (activeSection) {
       case 'dashboardOverview':
        return <DashboardOverview />;
      case 'pagesManagement':
        return <PagesManagement />;
      case 'commentManagement':
        return <CommentManagement />;
      // case 'negativeCommentDetection':
      //   return <NegativeCommentDetection />;
      // case 'inboxAutomation':
      //   return <InboxAutomation/>;
      // case 'aiSettings':
      //   return <AISettings />;
      // case 'activityLogs':
      //   return <ActivityLogs />;
      // case 'analyticsComingSoon':
      //   return <AnalyticsComingSoon />;
    
      default:
        return <DashboardOverview />; // Fallback
    }
  };

  return (
  //  Pass activeSection and setActiveSection as props to DashboardLayout
   // And render the current section content as children
    <AdminDashboardLayout activeSection={activeSection} setActiveSection={setActiveSection}>
      {renderContent()}
    </AdminDashboardLayout>
 
 );
};

export default Dashboard;