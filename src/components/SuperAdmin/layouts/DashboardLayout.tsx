"use client";

import React, { useState } from "react";
import { FiLogOut } from "react-icons/fi";
import {
  RiDashboardLine,
  RiUserSettingsLine,
  RiBuildingLine,
  RiComputerLine,
  RiSettings3Line,
  RiFileList3Line,
  RiShieldUserLine,
  RiMegaphoneLine,
  RiLogoutCircleRLine,
  RiMenuLine,
  RiCloseLine,
  RiBankCardLine,
  RiArticleLine,
  RiPhoneLine,
  RiGiftLine,
  RiPagesLine,
  RiFileListLine,
  RiMessage2Line,
  RiReplyLine,
} from "react-icons/ri";

interface DashboardLayoutProps {
  children?: React.ReactNode;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  activeSection,
  setActiveSection,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    {
      name: "Overview",
      section: "overview",
      icon: <RiDashboardLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Packages",
      section: "packages",
      icon: <RiBankCardLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "User Management",
      section: "users",
      icon: <RiUserSettingsLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Blog",
      section: "blog",
      icon: <RiArticleLine className="w-5 h-5 mr-3" />,
    },
    ,
    // {
    //   name: "System Monitoring",
    //   section: "monitoring",
    //   icon: <RiComputerLine className="w-5 h-5 mr-3" />,
    // },

    {
      name: "Contact Us",
      section: "contactus",
      icon: <RiPhoneLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Promotion",
      section: "promotion",
      icon: <RiGiftLine className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Audit Logs",
    //   section: "audit-logs",
    //   icon: <RiFileList3Line className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Security Center",
    //   section: "security",
    //   icon: <RiShieldUserLine className="w-5 h-5 mr-3" />,
    // },
    {
      name: "Pages",
      section: "pages",
      icon: <RiPagesLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Posts",
      section: "posts",
      icon: <RiFileListLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Comments",
      section: "comments",
      icon: <RiMessage2Line className="w-5 h-5 mr-3" />,
    },
    {
      name: "Reply",
      section: "reply",
      icon: <RiReplyLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Announcements",
      section: "announcements",
      icon: <RiMegaphoneLine className="w-5 h-5 mr-3" />,
    },
  ];

  const handleLogout = () => {
    window.location.href = "/auth/superadmin/signin";
  };

  return (
    <div className="h-screen bg-slate-100 font-sans text-gray-900 flex overflow-hidden">
      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-200 p-5 flex flex-col transform transition-transform duration-300 ease-in-out
  flex-shrink-0 shadow-2xl rounded-r-xl overflow-y-auto ${
    isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
  } md:relative md:translate-x-0 md:z-0`}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <RiUserSettingsLine className="w-8 h-8 text-sky-400 mr-3" />
            <div className="flex flex-col ">
              <span className="text-2xl font-bold">Abdul Awal</span>
              <span className="text-sm font-semibold border-b border-gray-700 pb-2">
                awalabdul.aiub@gmail.com
              </span>
            </div>
          </div>
          <button
            className="absolute top-2 right-2 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <RiCloseLine className="w-6 h-6 text-white" />
          </button>
        </div>

        <nav className="flex-grow space-y-2">
          {navItems.map((item) => (
            <button
              key={item.section}
              onClick={() => {
                setActiveSection(item.section);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition duration-150
              ${
                activeSection === item.section
                  ? "bg-sky-600 text-white shadow"
                  : "hover:bg-slate-700 hover:text-white text-slate-300"
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <button
            onClick={handleLogout}
            className="w-full py-3 px-4 font-semibold rounded-lg flex items-center justify-center transition bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:shadow-lg hover:scale-105 mt-[20px]"
          >
            <FiLogOut className="w-5 h-5 mr-2" />
            Logout
          </button>
          <div className="pt-4 border-t border-slate-700 text-sm text-slate-400">
            <p>&copy; 2025 Superadmin </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {/* Mobile Topbar */}
        <div className="md:hidden flex items-center justify-between mb-4">
          <span className="text-2xl font-bold">Abdul Awal</span>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-gray-600 hover:text-sky-600"
          >
            <RiMenuLine className="w-6 h-6" />
          </button>
        </div>

        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
