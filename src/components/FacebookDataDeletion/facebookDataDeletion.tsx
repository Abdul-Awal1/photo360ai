"use client";
import React, { useState } from "react";
import { Info, Mail, Trash2 } from "lucide-react";
import Link from "next/link";

const DataDeletionInstructions = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [auth, setAuth] = useState(null);
  const [db, setDb] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            {/* Reply Master AI */}
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-58 h-8"
            />
          </Link>
          <Link
            href="/"
            className="text-sm lg:text-xl xl:text-xl text-white hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </nav>

      <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
        {/* Hero Section */}
        <section className="gradient-bg-hero text-white py-24 text-center rounded-b-3xl shadow-xl">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Data Deletion Instructions
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Follow these steps to request the removal of your data from our
              systems.
            </p>
          </div>
        </section>

        {/* Data Deletion Content Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <p className="mb-12 text-gray-700 text-lg md:text-xl text-center">
                Please follow the steps below to request the removal of your
                data linked to our Facebook app.
              </p>

              {/* Step 1
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500 mb-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-blue-700 mb-3 flex items-center gap-3">
                  <Info className="w-6 h-6" /> Step 1: Find Your Facebook User
                  ID
                </h3>
                <p className="text-gray-600">
                  Visit{" "}
                  <a
                    href="https://www.facebook.com/help/community/question/?id=378910098941520"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800 transition-colors"
                  >
                    this Facebook help page
                  </a>{" "}
                  and follow the guide to find your Facebook User ID.
                </p>
              </div> */}

              {/* Step 2 */}
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 mb-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-green-700 mb-3 flex items-center gap-3">
                  <Mail className="w-6 h-6" /> Step 1: Submit Your Request
                </h3>
                <p className="text-gray-600">
                  Send an email to{" "}
                  <strong className="text-gray-800">
                    support@replymaster.ai
                  </strong>{" "}
                  with the following information:
                </p>
                <ul className="list-disc pl-6 mt-4 text-gray-700 space-y-2">
                  <li>
                    Subject line:{" "}
                    <code className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-sm font-mono">
                      Facebook Data Deletion Request
                    </code>
                  </li>
                  {/* <li>Your Facebook User ID</li> */}
                  <li>
                    App Name: <strong>Reply Master AI</strong>
                  </li>
                </ul>
              </div>

              {/* Step 3 */}
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500 mb-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-purple-700 mb-3 flex items-center gap-3">
                  <Trash2 className="w-6 h-6" /> Step 2: Confirmation
                </h3>
                <p className="text-gray-600">Our process:</p>
                <ol className="list-decimal pl-6 mt-4 text-gray-700 space-y-1">
                  <li>
                    We will acknowledge your request within{" "}
                    <strong>3 business days</strong>.
                  </li>
                  <li>
                    We will delete your data within{" "}
                    <strong>30 calendar days</strong>.
                  </li>
                  <li>
                    You will receive a final confirmation email once the
                    deletion is complete.
                  </li>
                </ol>
              </div>

              {/* What We Delete */}
              <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-xl mb-10 pb-8">
                <h3 className="text-xl font-bold text-blue-800 mb-2">
                  What We Delete
                </h3>
                <p className="text-gray-700">
                  Upon request, we will delete all data associated with your
                  Email ID, including your profile information, activity logs,
                  and any other personal information collected through our
                  Facebook integration.
                </p>
              </div>

              <p className="text-center text-gray-600">
                <strong>Need help?</strong> Contact{" "}
                <a
                  href="mailto:support@replymaster.ai"
                  className="text-blue-600 underline hover:text-blue-800 transition-colors"
                >
                  support@replymaster.ai
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default DataDeletionInstructions;
