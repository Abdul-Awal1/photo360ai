"use client";
import React, { useState } from "react";
import SmoothScrollLink from "./SmoothScrollLink";
import Link from "next/link";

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
          className="flex items-center gap-2 text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-300"
        >
          <img src="/images/rm.png" alt="Logo" className="w-100 h-20" />
          {/* Reply Master AI */}
        </SmoothScrollLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6">
          <li>
            <SmoothScrollLink
              href="#how-it-works"
              className="text-gray-600 hover:text-blue-600 font-medium transition duration-300"
            >
              How It Works
            </SmoothScrollLink>
          </li>
          <li>
            <SmoothScrollLink
              href="#features"
              className="text-gray-600 hover:text-blue-600 font-medium transition duration-300"
            >
              Features
            </SmoothScrollLink>
          </li>
          <li>
            <SmoothScrollLink
              href="#testimonials"
              className="text-gray-600 hover:text-blue-600 font-medium transition duration-300"
            >
              Testimonials
            </SmoothScrollLink>
          </li>
          <li>
            <SmoothScrollLink
              href="#pricing"
              className="text-gray-600 hover:text-blue-600 font-medium transition duration-300"
            >
              Pricing
            </SmoothScrollLink>
          </li>
          <li>
            <SmoothScrollLink
              href="#integrations"
              className="text-gray-600 hover:text-blue-600 font-medium transition duration-300"
            >
              Integrations
            </SmoothScrollLink>
          </li>
          <li>
            <Link
              href="/dashboard"
              className="text-gray-600 hover:text-blue-600 font-medium transition duration-300"
            >
              Admin
            </Link>
          </li>
          {/* <li>
            <Link href="/superadmin" className="text-gray-600 hover:text-blue-600 font-medium transition duration-300">
              Super Admin
            </Link>
          </li> */}
          <li>
            <Link
              href="/auth/signin"
              className="text-blue-600 hover:text-blue-700 font-medium transition duration-300"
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
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg py-4">
          <ul className="flex flex-col items-center space-y-3">
            <li>
              <SmoothScrollLink
                href="#how-it-works"
                className="text-gray-600 hover:text-blue-600 font-medium"
                onClick={handleLinkClick}
              >
                How It Works
              </SmoothScrollLink>
            </li>
            <li>
              <SmoothScrollLink
                href="#features"
                className="text-gray-600 hover:text-blue-600 font-medium"
                onClick={handleLinkClick}
              >
                Features
              </SmoothScrollLink>
            </li>
            <li>
              <SmoothScrollLink
                href="#testimonials"
                className="text-gray-600 hover:text-blue-600 font-medium"
                onClick={handleLinkClick}
              >
                Testimonials
              </SmoothScrollLink>
            </li>
            <li>
              <SmoothScrollLink
                href="#pricing"
                className="text-gray-600 hover:text-blue-600 font-medium"
                onClick={handleLinkClick}
              >
                Pricing
              </SmoothScrollLink>
            </li>
            <li>
              <SmoothScrollLink
                href="#integrations"
                className="text-gray-600 hover:text-blue-600 font-medium"
                onClick={handleLinkClick}
              >
                Integrations
              </SmoothScrollLink>
            </li>
            <li>
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-blue-600 font-medium"
                onClick={handleLinkClick}
              >
                Admin
              </Link>
            </li>
            {/* <li>
              <Link href="/superadmin" className="text-gray-600 hover:text-blue-600 font-medium" onClick={handleLinkClick}>
                Super Admin
              </Link>
            </li> */}
            <li>
              <Link
                href="/auth/signin"
                className="text-blue-600 hover:text-blue-700 font-medium"
                onClick={handleLinkClick}
              >
                Login
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
