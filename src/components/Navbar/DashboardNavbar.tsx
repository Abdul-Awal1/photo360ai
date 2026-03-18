"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Button } from "../Ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../Ui/avatar";
import { useRouter, usePathname } from "next/navigation";
// Icons import (Figma-r moto icons use korar jonno)
import {
  User,
  Settings,
  MessageSquareReply,
  HelpCircle,
  LogOut,
  ChevronRight,
} from "lucide-react";

const navigationItems = [
  { id: "home", label: "Home", path: "/home" },
  { id: "edit", label: "Edit Image", path: "/edit" },
  { id: "library", label: "My Library", path: "/library" },
];

const DashboardNavbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click outside hole dropdown close hoye jabe
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex w-full items-center justify-between px-4 py-3 bg-white border-b border-[#00000008] relative z-[100]">
      {/* Logo Section */}
      <div
        className="inline-flex items-center gap-2 cursor-pointer"
        onClick={() => router.push("/")}
      >
        <img
          src="/logo-1.svg"
          alt="logo"
          className="h-10 w-auto object-contain"
        />
        <div className="hidden md:flex items-center gap-1 font-black text-xl leading-[30px] whitespace-nowrap">
          <span className="text-gray-900">PHOTO</span>
          <span className="text-[#5d3dff]">360</span>
          <span className="text-gray-900">AI</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="inline-flex items-center gap-0.5 p-0.5 bg-zinc-100 rounded-full">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => router.push(item.path)}
            className={`h-9 px-4 py-2 rounded-full transition-colors text-sm ${
              pathname === item.path
                ? "bg-white text-zinc-800 font-semibold shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Right Side Icons & Avatar */}
      <div
        className="inline-flex items-center gap-4 relative"
        ref={dropdownRef}
      >
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            className="p-2 rounded-xl h-auto hover:bg-zinc-100"
          >
            <Image
              src="/dark-mode.svg"
              alt="Dark mode"
              width={24}
              height={24}
              className="w-6 h-6"
            />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="p-2 rounded-xl h-auto relative hover:bg-zinc-100"
          >
            <Image
              src="/notifications-none.svg"
              alt="Notifications"
              width={24}
              height={24}
              className="w-6 h-6"
            />
            <div className="flex w-[18px] h-[18px] items-center justify-center absolute top-0.5 right-0.5 bg-red-500 rounded-full">
              <span className="text-white text-[10px] font-bold">3</span>
            </div>
          </Button>
        </div>

        {/* User Avatar with Toggle */}
        <div className="relative">
          <Avatar
            className="w-10 h-10 cursor-pointer border border-zinc-100"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <AvatarImage
              src="/placeholder.png"
              alt="User avatar"
              className="object-cover"
            />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>

          {/* FIGMA PROFILE DROPDOWN */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-[280px] bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-[#f0f0f0] overflow-hidden p-6 animate-in fade-in zoom-in duration-200">
              {/* Header Info */}
              <div className="flex items-center gap-3 mb-6">
                <Avatar className="w-16 h-16">
                  <AvatarImage src="/placeholder.png" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <h4 className="font-bold text-zinc-900 text-[18px]">
                    John Doe
                  </h4>
                  <p className="text-zinc-400 text-sm mb-2">
                    johndoe@example.com
                  </p>
                  <span className="w-fit bg-[#F0F4FF] text-[#0043fc] text-[12px] font-bold px-3 py-1 rounded-full">
                    Free
                  </span>
                </div>
              </div>

              <div className="h-[1px] bg-zinc-100 w-full mb-4" />

              {/* Menu Items */}
              <div className="flex flex-col gap-1">
                <button className="flex items-center justify-between group p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-zinc-600" />
                    <span className="font-semibold text-zinc-700">
                      My Profile
                    </span>
                  </div>
                </button>

                <button className="flex items-center justify-between group p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Settings className="w-5 h-5 text-zinc-600" />
                    <span className="font-semibold text-zinc-700">
                      Settings
                    </span>
                  </div>
                </button>

                <button className="flex items-center justify-between group p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <MessageSquareReply className="w-5 h-5 text-zinc-600" />
                    <span className="font-semibold text-zinc-700">
                      Send Feedback
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-400" />
                </button>

                <button className="flex items-center justify-between group p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-zinc-600" />
                    <span className="font-semibold text-zinc-700">Help</span>
                  </div>
                </button>
              </div>

              {/* Log Out Button */}
              <div className="mt-4 flex justify-end">
                <button className="flex items-center gap-2 bg-[#0043fc] text-white font-bold py-3 px-6 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                  <LogOut className="w-5 h-5" />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
