"use client";

import { useState } from "react";
import DashboardNavbar from "@/components/Navbar/DashboardNavbar";
import SettingsSidebar from "@/components/Navbar/SettingsSidebar";
import AccountSettings from "@/components/Settings/AccountSettings";

import { Button } from "@/components/Ui/button";
import Image from "next/image";
import { BillingAndPackage } from "@/components/Settings/BillingAndPackage";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");

  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden">
      <DashboardNavbar />

      <div className="flex flex-col lg:flex-row w-full">
        <SettingsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-4 md:p-8 w-full max-w-full overflow-hidden">
          {activeTab === "account" && <AccountSettings />}
          {activeTab === "billing" && <BillingAndPackage />}
          {/* {activeTab === "usage" && <Usages />} */}
        </main>
      </div>

      <Button className="fixed right-4 bottom-4 md:right-6 md:bottom-6 rounded-3xl shadow-lg bg-gradient-to-br from-pink-400 to-indigo-600 gap-2 px-4 py-2 z-[9999]">
        <Image src="/file-upload.svg" alt="Upload" width={24} height={24} />
        <span className="text-white font-semibold whitespace-nowrap">
          Upload Image
        </span>
      </Button>
    </div>
  );
}
