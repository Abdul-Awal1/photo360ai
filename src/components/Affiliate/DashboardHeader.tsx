"use client";
import React from "react";
import { LogOut } from "lucide-react";

interface DashboardHeaderProps {
  onLogout: () => void;
  title: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onLogout,
  title,
}) => {
  return (
    <header className="hidden lg:flex bg-white border-b border-slate-200 p-4 justify-between items-center">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <img
            src="https://placehold.co/40x40/E2E8F0/475569?text=A"
            alt="Avatar"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold text-slate-800">John Doe</p>
            <p className="text-sm text-slate-500">affiliate@example.com</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center text-slate-600 hover:text-red-500 font-semibold p-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
