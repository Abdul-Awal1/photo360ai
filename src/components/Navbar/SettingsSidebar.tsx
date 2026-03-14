"use client";

import { Button } from "@/components/Ui/button";
import { SettingsIcon, Menu, X } from "lucide-react";
import { useState } from "react";

const navigationItems = [
  { label: "Account Settings", value: "account" },
  { label: "Billing & Package", value: "billing" },
  { label: "Usages", value: "usage" },
];

export default function SettingsSidebar({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (value: string) => void;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavContent = () => (
    <nav className="flex flex-col gap-1.5">
      {navigationItems.map((item) => {
        const isActive = activeTab === item.value;

        return (
          <Button
            key={item.value}
            variant="ghost"
            onClick={() => {
              setActiveTab(item.value);
              setIsMobileMenuOpen(false);
            }}
            className={`h-11 px-4 rounded-xl justify-start transition-all duration-200 ${
              isActive
                ? "bg-[#0000000d] text-zinc-900"
                : "text-zinc-500 hover:bg-[#00000005] hover:text-zinc-800"
            }`}
          >
            <span className="font-bold text-[15px] tracking-tight">
              {item.label}
            </span>
          </Button>
        );
      })}
    </nav>
  );

  return (
    <>
      <div className="lg:hidden fixed top-[100PX] left-2 z-[60]">
        <Button
          onClick={() => setIsMobileMenuOpen(true)}
          className="w-12 h-12 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-zinc-100 flex items-center justify-center hover:bg-zinc-50 active:scale-90 transition-all"
        >
          <Menu className="w-6 h-6 text-zinc-800" />
        </Button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[100]">
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-[2px] animate-in fade-in duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <aside className="absolute top-0 left-0 h-full w-72 bg-white px-7 pt-12 pb-24 border-r shadow-2xl flex flex-col animate-in slide-in-from-left duration-500 ease-out">
            <header className="inline-flex items-center justify-between mb-10">
              <div className="inline-flex items-center gap-2.5">
                <SettingsIcon className="w-6 h-6 text-zinc-800" />
                <h1 className="font-[900] text-zinc-800 text-2xl tracking-tight">
                  Settings
                </h1>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-full h-9 w-9 bg-zinc-50 text-zinc-400"
              >
                <X className="w-5 h-5" />
              </Button>
            </header>
            <NavContent />
          </aside>
        </div>
      )}

      <aside className="hidden lg:flex w-64 flex-shrink-0 flex-col px-7 pt-12 pb-24 border-r border-zinc-100">
        <header className="inline-flex items-center gap-2.5 mb-10">
          <SettingsIcon className="w-6 h-6 text-zinc-800" />
          <h1 className="font-[900] text-zinc-800 text-2xl tracking-tight">
            Settings
          </h1>
        </header>
        <NavContent />
      </aside>
    </>
  );
}
