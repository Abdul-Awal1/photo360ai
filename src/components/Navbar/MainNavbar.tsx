"use client";

import React, { useState, useEffect } from "react";
import { UploadIcon } from "lucide-react";
import { Button } from "@/components/Ui/button";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface NavbarProps {
  forceScrolled?: boolean;
  onUploadClick?: () => void;
}

export const Navbar = ({
  forceScrolled = false,
  onUploadClick,
}: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    if (!forceScrolled) {
      window.addEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(true);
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
      className={`flex w-full items-center justify-between px-6 py-3 z-50 transition-all duration-300 ease-in-out ${
        showScrolledStyle
          ? "fixed top-0 bg-white/90 backdrop-blur-md shadow-sm"
          : "absolute top-0 left-0 bg-transparent"
      }`}
    >
      {/* Logo Section */}
      <div
        className="inline-flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
        onClick={() => router.push("/")}
      >
        <img
          src={showScrolledStyle ? "/logo-1.svg" : "/logo.svg"}
          alt="logo"
          className="h-10 w-auto object-contain"
        />
        <div className="hidden md:flex items-center font-black text-xl [font-family:'Urbanist',Helvetica]">
          <span className={showScrolledStyle ? "text-gray-900" : "text-white"}>
            PHOTO
          </span>
          <span className={showScrolledStyle ? "text-[#5d3dff]" : "text-white"}>
            360
          </span>
          <span
            className={`ml-1 ${showScrolledStyle ? "text-gray-900" : "text-white"}`}
          >
            AI
          </span>
        </div>
      </div>

      {/* Navigation - EXACT LOGIC */}
      <nav
        onMouseLeave={() => setHoveredPath(null)}
        className="hidden md:inline-flex items-center gap-1 relative"
      >
        {navigationItems.map((item) => {
          const isActive = pathname === item.path;
          const isHovered = hoveredPath === item.path;

          return (
            <button
              key={item.path}
              onMouseEnter={() => setHoveredPath(item.path)}
              onClick={() => router.push(item.path)}
              className={`relative px-5 py-2 text-sm font-bold rounded-full transition-all duration-300 [font-family:'Poppins',Helvetica] outline-none ${
                showScrolledStyle
                  ? // স্ক্রল অবস্থায় আগের ডিজাইন
                    isActive
                    ? "bg-gray-100 text-black shadow-sm"
                    : "text-gray-600 hover:text-black hover:bg-gray-100"
                  : // টপে থাকা অবস্থায় আপনার নতুন রিকোয়ারমেন্ট
                    isHovered
                    ? "text-[#5d3dff]" // হোভার করলে নীল টেক্সট
                    : isActive && !hoveredPath
                      ? "bg-white/10 text-white" // শুধু সিলেক্টেড থাকলে white/10
                      : "text-white" // বাকিগুলো নরমাল
              }`}
            >
              {/* হোভার স্লাইডিং ইফেক্ট (শুধু টপ মোডে) */}
              {!showScrolledStyle && isHovered && (
                <motion.div
                  layoutId="navbar-pill-active"
                  className="absolute inset-0 bg-white rounded-full -z-10 shadow-lg"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                />
              )}
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Right Actions */}
      <div className="inline-flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onUploadClick}
          className={`rounded-full h-10 w-10 transition-all ${
            showScrolledStyle
              ? "bg-gray-100 hover:bg-gray-200 text-black"
              : "bg-white/10 hover:bg-white/20 text-white"
          }`}
        >
          <UploadIcon className="w-5 h-5" />
        </Button>

        <Button
          className={`h-10 px-6 rounded-full font-bold text-sm transition-all duration-300 active:scale-95 shadow-sm hover:scale-105 hover:shadow-md ${
            showScrolledStyle
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-white text-[#5d3dff] hover:bg-gray-100"
          }`}
          onClick={() => router.push("/auth")}
        >
          Sign In
        </Button>
      </div>
    </header>
  );
};
