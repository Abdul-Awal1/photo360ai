"use client";
import React from "react";
import { DollarSign, MousePointerClick, TrendingUp, Users } from "lucide-react";
import EarningsChart from "./EarningsChart";
import ResourcesCard from "./ResourcesCard";
import ReferralLinkCard from "./ReferralLinkCard";
import RecentActivityTable from "./RecentActivityTable";
import StatCard from "./StatCard";

const DashboardHome: React.FC = () => {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <StatCard
          title="Total Earnings"
          value="$1,250.50"
          icon={<DollarSign />}
          change="+12.5%"
        />
        <StatCard
          title="Total Referrals"
          value="82"
          icon={<Users />}
          change="+5"
        />
        <StatCard
          title="Conversion Rate"
          value="4.2%"
          icon={<TrendingUp />}
          change="-0.2%"
          isNegative
        />
        <StatCard
          title="Total Clicks"
          value="1950"
          icon={<MousePointerClick />}
          change="+150"
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <ReferralLinkCard />
          <RecentActivityTable />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <EarningsChart />
          <ResourcesCard />
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
