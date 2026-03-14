"use client";
import { useState } from "react";
import Image from "next/image";
import { Button } from "../Ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../Ui/avatar";

import { useRouter, usePathname } from "next/navigation";

const navigationItems = [
  { id: "home", label: "Home", path: "/home" },
  { id: "edit", label: "Edit Image", path: "/edit" },
  { id: "library", label: "My Library", path: "/library" },
];

const DashboardNavbar = () => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <header className="flex w-full items-center justify-between px-4 py-3 bg-white border-b border-[#00000008]">
      <div
        className="inline-flex items-center gap-2 relative flex-[0_0_auto] cursor-pointer"
        onClick={() => router.push("/")}
      >
        <img
          src="/logo-1.svg"
          alt="logo"
          className="h-10 w-auto object-contain"
        />

        <div className="inline-flex items-center gap-2 relative flex-[0_0_auto] hidden md:flex">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1px] font-black text-xl leading-[30px] whitespace-nowrap text-gray-900">
              PHOTO
            </div>

            <div className="mt-[-1px] text-xl leading-[30px] relative w-fit font-black whitespace-nowrap text-[#5d3dff]">
              360
            </div>
          </div>

          <div className="text-xl relative w-fit mt-[-1px] font-black leading-[30px] whitespace-nowrap text-gray-900">
            AI
          </div>
        </div>
      </div>

      <nav className="inline-flex items-center gap-0.5 p-0.5 bg-zinc-100 rounded-full">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => router.push(item.path)}
            className={`h-9 px-4 py-2 rounded-full transition-colors ${
              pathname === item.path
                ? "bg-white text-zinc-800 font-semibold"
                : "text-zinc-600"
            }`}
          >
            <span className="whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="inline-flex items-center gap-4 flex-[0_0_auto]">
        <div className="inline-flex items-center flex-[0_0_auto]">
          <Button
            variant="ghost"
            size="icon"
            className="gap-0.5 p-2 rounded-xl h-auto"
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
            className="p-2 rounded-xl h-auto relative"
          >
            <Image
              src="/notifications-none.svg"
              alt="Notifications"
              width={24}
              height={24}
              className="w-6 h-6"
            />

            <div className="flex w-[18px] h-[18px] items-center justify-center gap-2.5 px-1 py-0 absolute top-0.5 right-0.5 bg-red-500 rounded-2xl">
              <div className="[font-family:'Poppins',Helvetica] font-semibold text-white text-[11px] leading-4 tracking-[0] whitespace-nowrap">
                3
              </div>
            </div>
          </Button>
        </div>

        <Avatar className="w-10 h-10">
          <AvatarImage
            src="/placeholder.png"
            alt="User avatar"
            className="object-cover"
          />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};

export default DashboardNavbar;
