"use client";
import React, { useState } from "react";
import { HiOutlineMenu } from "react-icons/hi";
import { FaSignInAlt, FaUserShield, FaThList } from "react-icons/fa";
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
const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md py-4 z-50 sticky top-0">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo / Brand */}
        <SmoothScrollLink
          href="#hero"
          className="flex items-center gap-2 text-2xl md:text-sm lg:text-xl xl:text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-300"
        >
          {/* <img src="/images/rm.png" alt="Logo" className="w-100 h-20" /> */}
          Reply Master AI
        </SmoothScrollLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6">
          <li>
            <SmoothScrollLink
              href="#how-it-works"
              className="text-gray-600 hover:text-blue-600 text-2xl md:text-sm lg:text-xl xl:text-xl transition duration-300"
            >
              How It Works
            </SmoothScrollLink>
          </li>
          <li>
            <SmoothScrollLink
              href="#features"
              className="text-gray-600 hover:text-blue-600 text-2xl md:text-sm lg:text-xl xl:text-xl transition duration-300"
            >
              Features
            </SmoothScrollLink>
          </li>
          <li>
            <SmoothScrollLink
              href="#testimonials"
              className="text-gray-600 hover:text-blue-600 text-2xl md:text-sm lg:text-xl xl:text-xl transition duration-300"
            >
              Success Stories
            </SmoothScrollLink>
          </li>
          <li>
            <SmoothScrollLink
              href="#pricing"
              className="text-gray-600 hover:text-blue-600 text-2xl md:text-sm lg:text-xl xl:text-xl transition duration-300"
            >
              Pricing
            </SmoothScrollLink>
          </li>
          {/* <li>
            <SmoothScrollLink
              href="#integrations"
              className="text-gray-600 hover:text-blue-600 text-2xl md:text-sm lg:text-xl xl:text-2xl transition duration-300"
            >
              Integrations
            </SmoothScrollLink>
          </li> */}
          {/* <li>
            <Link
              href="/dashboard"
              className="flex items-center gap-1 text-gray-600 hover:text-blue-600 text-2xl md:text-sm lg:text-xl xl:text-xl transition duration-300"
            >
              Admin
            </Link>
          </li> */}
          <li>
            <Link
              href="/auth/signin"
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-2xl md:text-sm lg:text-xl xl:text-xl transition duration-300"
            >
              Login
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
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
                <SmoothScrollLink
                  href="#testimonials"
                  onClick={handleLinkClick}
                >
                  Success Stories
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
                  href="/auth/signin"
                  onClick={handleLinkClick}
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-6 rounded-full text-md font-semibold shadow-md hover:from-blue-600 hover:to-indigo-700 transition"
                >
                  <FaSignInAlt />
                  Login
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
