"use client";
import React, { useState } from "react";
import {
  Banknote,
  BookOpen,
  HelpCircle,
  LayoutDashboard,
  Settings,
  Users,
  Menu,
  X,
  LogOut,
} from "lucide-react";

interface DashboardSidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  onLogout?: () => void;
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeView,
  setActiveView,
  onLogout,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { icon: <LayoutDashboard />, name: "Dashboard" },
    { icon: <Users />, name: "Referrals" },
    { icon: <Banknote />, name: "Payouts" },
    { icon: <BookOpen />, name: "Resources" },
    { icon: <Settings />, name: "Settings" },
  ];

  return (
    <>
      {/* ========== Desktop Sidebar ========== */}
      <aside className="w-64 bg-white border-r border-slate-200 p-6 flex-col hidden lg:flex">
        {/* Logo */}
        <div className="flex items-center space-x-2 mb-10">
          <img
            src="/blacklogo.svg"
            alt="Reply Master AI Logo"
            className="w-58 h-8"
          />
        </div>

        {/* Navigation */}
        <nav className="flex-1">
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => setActiveView(item.name)}
                  className={`w-full flex items-center py-3 px-4 rounded-lg transition-colors text-slate-700 font-medium ${
                    activeView === item.name
                      ? "bg-blue-50 text-blue-600"
                      : "hover:bg-slate-100"
                  }`}
                >
                  {React.cloneElement(item.icon, { size: 20 })}
                  <span className="ml-3">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer Section */}
        <div className="mt-auto space-y-4 border-t border-slate-200 pt-4">
          {/* User Info */}

          {/* Support link */}
          <a
            href="#"
            className="flex items-center py-3 px-4 rounded-lg transition-colors text-slate-700 hover:bg-slate-100 font-medium"
          >
            <HelpCircle size={20} />
            <span className="ml-3">Support</span>
          </a>
        </div>
      </aside>

      {/* ========== Mobile Top Bar ========== */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 fixed top-0 left-0 right-0 z-50">
        <img src="/blacklogo.svg" alt="Logo" className="h-8" />
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* ========== Mobile Sidebar Drawer ========== */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 p-6 flex flex-col transform transition-transform duration-300 z-50 overflow-y-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        <div className="flex items-center justify-between mb-5">
          <img
            src="/blacklogo.svg"
            alt="Reply Master AI Logo"
            className="w-58 h-8"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-700 hover:bg-slate-100 rounded-md p-2"
          >
            <X size={22} />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-5">
          {/* <img
            src="https://placehold.co/40x40/E2E8F0/475569?text=A"
            alt="Avatar"
            className="w-10 h-10 rounded-full"
          /> */}
          <div>
            <p className="font-semibold text-slate-800">John Doe</p>
            <p className="text-sm text-slate-500">affiliate@example.com</p>
          </div>
        </div>
        <nav className="flex-1">
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => {
                    setActiveView(item.name);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center py-3 px-4 rounded-lg transition-colors text-slate-700 font-medium ${
                    activeView === item.name
                      ? "bg-blue-50 text-blue-600"
                      : "hover:bg-slate-100"
                  }`}
                >
                  {React.cloneElement(item.icon, { size: 20 })}
                  <span className="ml-3">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Footer */}
        <div className="mt-auto space-y-4 border-t border-slate-200 pt-4">
          <a
            href="#"
            className="flex items-center py-3 px-4 rounded-lg transition-colors text-slate-700 hover:bg-slate-100 font-medium"
          >
            <HelpCircle size={20} />
            <span className="ml-3">Support</span>
          </a>
          <button
            onClick={() => {
              setIsOpen(false);
              if (onLogout) onLogout();
            }}
            className="flex items-center py-3 px-4 rounded-lg transition-colors text-slate-700 hover:bg-red-50 hover:text-red-500 font-medium"
          >
            <LogOut size={20} />
            <span className="ml-3">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
