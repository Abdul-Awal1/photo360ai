// --- DASHBOARD COMPONENTS ---
"use client";
import React, { useEffect, useState } from "react";
import DashboardHome from "./DashboardHome";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";
import ReferralsPage from "./ReferralsPage";
import PayoutsPage from "./PayoutsPage";
import ResourcesPage from "./ResourcesPage";
import SettingsPage from "./SettingsPage";

interface DashboardPageProps {
  onLogout: () => void;
}
const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState("Dashboard");

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <DashboardHome />;
      case "Referrals":
        return <ReferralsPage />;
      case "Payouts":
        return <PayoutsPage />;
      case "Resources":
        return <ResourcesPage />;
      case "Settings":
        return <SettingsPage />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex">
      <DashboardSidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col">
        <DashboardHeader onLogout={onLogout} title={activeView} />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto mt-14 lg:mt-0">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};
export default DashboardPage;
