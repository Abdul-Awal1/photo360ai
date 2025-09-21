"use client";
import React, { useState, useEffect } from "react";
import { HiOutlineMenu } from "react-icons/hi";
import {
  FaSignInAlt,
  FaUserShield,
  FaThList,
  FaUserPlus,
} from "react-icons/fa";
import SmoothScrollLink from "./SmoothScrollLink";
import Link from "next/link";
import {
  FaRocket,
  FaCogs,
  FaUsers,
  FaDollarSign,
  FaPuzzlePiece,
} from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import { RiPlayCircleFill } from "react-icons/ri";
import { FiExternalLink } from "react-icons/fi";

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginExpire, setIsLoginExpire] = useState(false);
  const [loginExpired, setLoginExpired] = useState(false);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30px 0px -60% 0px",
        threshold: 0.2,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [setActiveLink]);

  useEffect(() => {
    if (isLoginExpire) {
      checkUserLoginExpire();
    }
  }, [isLoginExpire]);

  const checkUserLoginExpire = async () => {
    setIsLoginExpire(false);
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/check-login-expire`
    );

    // url.searchParams.append("createdBy", email);

    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // correct placement

        // No body in GET requests
      });

      if (!response.ok) {
        // setIsLoading(false);
        setLoginExpired(true);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("postId", data?.data);
      if (data.status === 200) {
        setLoginExpired(false);
      } else {
        setLoginExpired(true);
      }
    } catch (error) {
      setLoginExpired(true);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };
  const handlePixelEvent = () => {
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("trackCustom", "GetStartedClicked");
      // 👉 Or use a standard event:
      // (window as any).fbq("track", "Lead");
    }
  };
  return (
    <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo / Brand */}
        <SmoothScrollLink
          href="#hero"
          className="flex items-center gap-2 text-2xl md:text-sm lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
        >
          {/* <img src="/images/rm.png" alt="Logo" className="w-100 h-20" /> */}
          <img
            src="/Logo.svg"
            alt="Reply Master AI Logo"
            className="w-58 h-8"
          />

          {/* Reply Master AI */}
        </SmoothScrollLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6">
          {[
            { id: "how-it-works", label: "How It Works" },
            { id: "features", label: "Features" },
            { id: "demo", label: "Watch Demo" },
            { id: "pricing", label: "Pricing" },
          ].map(({ id, label }) => (
            <li key={id}>
              <SmoothScrollLink
                href={`#${id}`}
                className={`text-2xl md:text-sm lg:text-xl xl:text-xl transition duration-300 ${
                  activeLink === id
                    ? "underline font-bold text-white"
                    : "text-white "
                } hover:underline hover:font-bold hover:text-white`}
              >
                {label}
              </SmoothScrollLink>
            </li>
          ))}
          <li>
            <Link
              href={"/auth/signin"}
              // href={
              //   loginExpired
              //     ? "/auth/signin"
              //     : `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`
              // }
              // onClick={() => {
              //   setIsLoginExpire(true);
              // }}
              className="flex items-center gap-1 text-2xl md:text-sm lg:text-xl xl:text-lg font-semibold px-4 py-1 rounded-lg bg-white text-blue-600 hover:shadow-2xl transform hover:scale-105 transition duration-300"
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              // href={
              //   loginExpired
              //     ? "/auth/signin"
              //     : `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`
              // }
              href={"/auth/signup"}
              // onClick={() => {
              //   setIsLoginExpire(true);
              // }}
              // onClick={handlePixelEvent}
              className="flex items-center gap-1 text-2xl md:text-sm lg:text-xl xl:text-lg font-semibold px-4 py-1 rounded-lg bg-white text-blue-600 hover:shadow-2xl transform hover:scale-105 transition duration-300"
            >
              Get Started
            </Link>
          </li>
          <li>
            <Link
              // href={
              //   loginExpired
              //     ? "/auth/signin"
              //     : `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`
              // }
              href={"/try-demo"}
              // onClick={() => {
              //   setIsLoginExpire(true);
              // }}
              // onClick={handlePixelEvent}
              className="flex items-center gap-1 text-2xl md:text-sm lg:text-xl xl:text-lg font-semibold px-4 py-1 rounded-lg bg-white text-blue-600 hover:shadow-2xl transform hover:scale-105 transition duration-300"
            >
              Try Demo
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            className="text-white focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <HiOutlineMenu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="relative bg-white rounded-3xl shadow-xl p-6 ring-1 ring-blue-200 mx-4 mt-20 animate-slide-in-down"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-600 transition"
              aria-label="Close Menu"
            >
              <AiOutlineClose className="w-6 h-6" />
            </button>

            {/* Menu Links */}
            <ul className="flex flex-col space-y-6 items-start mt-4">
              <li className="flex items-center gap-3 text-lg text-gray-800 hover:text-blue-600 transition">
                {/* <FaRocket className="text-blue-500" /> */}
                <SmoothScrollLink
                  href="#how-it-works"
                  onClick={handleLinkClick}
                >
                  How It Works
                </SmoothScrollLink>
              </li>
              <li className="flex items-center gap-3 text-lg text-gray-800 hover:text-blue-600 transition">
                {/* <FaCogs className="text-green-500" /> */}
                <SmoothScrollLink href="#features" onClick={handleLinkClick}>
                  Features
                </SmoothScrollLink>
              </li>
              <li className="flex items-center gap-3 text-lg text-gray-800 hover:text-blue-600 transition">
                {/* <FaUsers className="text-purple-500" /> */}
                <SmoothScrollLink href="#demo" onClick={handleLinkClick}>
                  Watch Demo
                </SmoothScrollLink>
              </li>
              <li className="flex items-center gap-3 text-lg text-gray-800 hover:text-blue-600 transition">
                {/* <FaDollarSign className="text-yellow-500" /> */}
                <SmoothScrollLink href="#pricing" onClick={handleLinkClick}>
                  Pricing
                </SmoothScrollLink>
              </li>
              {/* <li className="flex items-center gap-3 text-lg text-gray-800 hover:text-blue-600 transition">
                <FaPuzzlePiece className="text-pink-500" />
                <SmoothScrollLink
                  href="#integrations"
                  onClick={handleLinkClick}
                >
                  Integrations
                </SmoothScrollLink>
              </li> */}
              {/* <li className="flex items-center gap-3 text-lg text-gray-800 hover:text-blue-600 transition">
                <FaUserShield className="text-red-500" />
                <Link href="/dashboard" onClick={handleLinkClick}>
                  Admin
                </Link>
              </li> */}
              <li className="w-full mt-4">
                <Link
                  href={"/auth/signin"}
                  // href={
                  //   loginExpired
                  //     ? "/auth/signin"
                  //     : `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`
                  // }
                  // onClick={() => {
                  //   handleLinkClick();
                  //   setIsLoginExpire(true);
                  // }}
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-6 rounded-full text-md font-semibold shadow-md hover:from-blue-600 hover:to-indigo-700 transition"
                >
                  <FaSignInAlt />
                  Login
                </Link>
              </li>
              <li className="w-full mt-4">
                <Link
                  href={"/auth/signup"}
                  // href={
                  //   loginExpired
                  //     ? "/auth/signin"
                  //     : `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`
                  // }
                  // onClick={() => {
                  //   handleLinkClick();
                  //   setIsLoginExpire(true);
                  // }}
                  // onClick={handlePixelEvent}
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-6 rounded-full text-md font-semibold shadow-md hover:from-blue-600 hover:to-indigo-700 transition"
                >
                  <FaUserPlus />
                  Get Started
                </Link>
              </li>
              <li className="w-full mt-4">
                <Link
                  href={"/try-demo"}
                  // href={
                  //   loginExpired
                  //     ? "/auth/signin"
                  //     : `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`
                  // }
                  // onClick={() => {
                  //   handleLinkClick();
                  //   setIsLoginExpire(true);
                  // }}
                  // onClick={handlePixelEvent}
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-6 rounded-full text-md font-semibold shadow-md hover:from-blue-600 hover:to-indigo-700 transition"
                >
                  <FiExternalLink />
                  Try Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
