"use client";

import React, { useState, useEffect } from "react";
import { UploadIcon } from "lucide-react";
import { Button } from "@/components/Ui/button";
import { useRouter, usePathname } from "next/navigation";

interface NavbarProps {
  forceScrolled?: boolean;
  onUploadClick?: () => void;
}

export const Navbar = ({
  forceScrolled = false,
  onUploadClick,
}: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // যদি forceScrolled সত্য হয়, তাহলে স্ক্রল লিসেনার দরকার নেই
    if (!forceScrolled) {
      window.addEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(true); // অন্য পেইজে সবসময় স্ক্রলড স্টাইল থাকবে
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [forceScrolled]);

  const showScrolledStyle = isScrolled || forceScrolled;

  const navigationItems = [
    { label: "Home", path: "/" },
    { label: "Edit Image", path: "/#edit-image" },
    { label: "About", path: "/about" },
    { label: "Blogs", path: "/blogs" },
    { label: "Pricing", path: "/pricing" },
  ];

  return (
    <header
      className={`flex w-full items-center justify-between px-4 py-3 z-50 transition-all duration-300 ease-in-out ${
        showScrolledStyle
          ? "fixed top-0 bg-white/90 backdrop-blur-md shadow-sm"
          : "absolute top-0 left-0 bg-transparent"
      }`}
    >
      <div
        className="inline-flex items-center gap-2 relative flex-[0_0_auto] cursor-pointer"
        onClick={() => router.push("/")}
      >
        <img
          src={showScrolledStyle ? "/logo-1.svg" : "/logo.svg"}
          alt="logo"
          className="h-10 w-auto object-contain"
        />

        <div className="inline-flex items-center gap-2 relative flex-[0_0_auto] hidden md:flex">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <div
              className={`relative w-fit mt-[-1.00px] [font-family:'Urbanist',Helvetica] font-black text-xl tracking-[0] leading-[30px] whitespace-nowrap transition-colors ${
                showScrolledStyle ? "text-gray-900" : "text-white"
              }`}
            >
              PHOTO
            </div>

            <div
              className={`mt-[-1.00px] text-xl leading-[30px] relative w-fit [font-family:'Urbanist',Helvetica] font-black tracking-[0] whitespace-nowrap transition-colors ${
                showScrolledStyle ? "text-[#5d3dff]" : "text-white"
              }`}
            >
              360
            </div>
          </div>

          <div
            className={`text-xl relative w-fit mt-[-1.00px] [font-family:'Urbanist',Helvetica] font-black tracking-[0] leading-[30px] whitespace-nowrap transition-colors ${
              showScrolledStyle ? "text-gray-900" : "text-white"
            }`}
          >
            AI
          </div>
        </div>
      </div>

      <nav
        className={`hidden md:inline-flex items-center gap-0.5 p-0.5 relative flex-[0_0_auto] rounded-full transition-colors ${
          showScrolledStyle ? "bg-gray-100/50 border border-gray-200" : ""
        }`}
      >
        {navigationItems.map((item) => {
          const isActive =
            pathname === item.path || (item.path === "/" && pathname === "/");

          return (
            <Button
              key={item.label}
              variant="ghost"
              onClick={() => router.push(item.path)}
              className={`h-9 gap-1 px-4 py-2 inline-flex items-center relative flex-[0_0_auto] rounded-full transition-all ${
                isActive
                  ? showScrolledStyle
                    ? "bg-white text-black shadow-sm"
                    : "bg-[#ffffff1a] text-white"
                  : showScrolledStyle
                    ? "text-gray-600 hover:text-black hover:bg-gray-200"
                    : "text-white/80 hover:text-white hover:bg-[#ffffff1a]"
              }`}
            >
              <span
                className={`mt-[-1.50px] ${
                  isActive ? "font-bold" : "font-semibold"
                } relative w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[21px] whitespace-nowrap`}
              >
                {item.label}
              </span>
            </Button>
          );
        })}
      </nav>

      <div className="inline-flex items-center gap-2 relative flex-[0_0_auto]">
        <Button
          variant="ghost"
          size="icon"
          onClick={onUploadClick}
          className={`gap-0.5 p-2 inline-flex items-center relative flex-[0_0_auto] rounded-full transition-colors ${
            showScrolledStyle
              ? "bg-gray-100 hover:bg-gray-200 text-black"
              : "bg-[#ffffff1a] hover:bg-[#ffffff33] text-white"
          }`}
        >
          <UploadIcon className="w-5 h-5" />
        </Button>

        <Button
          className={`inline-flex h-10 items-center gap-1 px-5 py-2 relative flex-[0_0_auto] rounded-full shadow-shadow-xs transition-colors ${
            showScrolledStyle
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-black border border-solid border-[#ffffff4c] hover:bg-black/90 text-white"
          }`}
          onClick={() => router.push("/auth")}
        >
          <span className="font-bold relative w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[21px] whitespace-nowrap">
            Sign In
          </span>
        </Button>
      </div>
    </header>
  );
};
