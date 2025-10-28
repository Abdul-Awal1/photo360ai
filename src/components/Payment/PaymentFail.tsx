"use client";
import React, { useState, useEffect } from "react";

// SVG Icon for the canceled message
const XCircleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-red-500"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  </svg>
);

const PaymentFail = () => {
  // State for mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // State for Firebase authentication
  const [auth, setAuth] = useState(null);
  const [db, setDb] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      {/* Hero Section */}
      <section className="gradient-bg-hero text-white py-24 text-center rounded-b-3xl shadow-xl">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Payment Fail
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Your transaction was not completed. You have not been charged.
          </p>
        </div>
      </section>

      {/* Payment Canceled Content Section */}
      <section className="py-16 md:py-20 flex-grow">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg text-center">
            <div className="flex justify-center mb-6">
              <XCircleIcon />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Your Payment Was Fail
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              It looks like you payment process failed. No worries, your Payment
              has been discarded and you have not been charged.
            </p>

            <div className="flex items-center justify-center space-x-4">
              <a
                href="/dashboard"
                className="inline-block bg-gray-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-700 transition-transform transform hover:scale-105 duration-300 shadow-md"
              >
                Return to Homepage
              </a>
              <a
                href="/dashboard?section=upgrade_plan"
                className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300 shadow-md"
              >
                Try Again
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentFail;
