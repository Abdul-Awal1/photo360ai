import React, { useEffect, useState, Suspense } from "react";
import { Metadata } from "next";
import ContactUs from "@/components/ContactUs/ContactUs";

const HelpAndSupport: React.FC = () => {
  return (
    <>
      {/* <div className="p-6 bg-white rounded-lg shadow-md animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center">
          <svg
            className="w-8 h-8 mr-3 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          Help & Support
        </h2>
        <p className="text-gray-600 mb-8">
          Find answers to common questions and troubleshooting steps here.
        </p>

        <div className="space-y-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-red-700 mb-3">
              Why Don’t I See My Facebook Pages in ReplyMaster?
            </h3>
            <p className="text-gray-700">
              If you’ve successfully connected Facebook but don’t see your pages
              listed in ReplyMaster, this usually means you are not an{" "}
              <strong className="font-semibold">admin</strong> of those pages.
              Only page admins can connect and manage pages in ReplyMaster.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              How to Check if You’re a Page Admin
            </h3>
            <p className="text-gray-700 mb-4">
              Follow these steps to confirm your access level on Facebook:
            </p>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Open Facebook and log in to your account.</li>
              <li>Navigate to the page you’re trying to connect.</li>
              <li>
                Go to the{" "}
                <strong className="font-semibold">
                  Professional Dashboard
                </strong>{" "}
                (you’ll find it on the left-hand menu of your page).
              </li>
              <li>
                In the dashboard, click on{" "}
                <strong className="font-semibold">Page Access</strong>.
              </li>
              <li>
                Look under{" "}
                <strong className="font-semibold">
                  People with Facebook Access
                </strong>
                . If you see your name listed with Admin access, you’re good to
                go.
              </li>
              <li>
                If your name is not listed, it means you don’t have admin
                rights.
              </li>
            </ol>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              What to Do if You’re Not an Admin
            </h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>
                Ask an existing page admin to add you as an admin under Page
                Access.
              </li>
              <li>
                Once added, log out of ReplyMaster.ai and then log back in.
              </li>
              <li>After re-logging, your pages should appear automatically.</li>
            </ol>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-green-800 mb-4">Summary</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span className="text-gray-700">
                  If you don’t see your pages, it’s almost always an access
                  issue.
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span className="text-gray-700">
                  You must be an{" "}
                  <strong className="font-semibold">admin</strong> (not just
                  editor or moderator) to connect pages.
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span className="text-gray-700">
                  After updating your access, always{" "}
                  <strong className="font-semibold">
                    log out and log back in
                  </strong>{" "}
                  to refresh permissions.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div> */}
      <div className="p-6 bg-white rounded-lg shadow-md animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center">
          <svg
            className="w-8 h-8 mr-3 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          Help & Support
        </h2>
        <p className="text-gray-600 mb-8">
          Find answers to common questions and troubleshooting steps here.
        </p>

        <div className="space-y-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-blue-800 mb-4">
              Connecting Your Page: A Step-by-Step Guide
            </h3>
            <ol className="list-decimal list-inside space-y-6 text-gray-700">
              <li>
                From the main connection screen, click the "Facebook" button to
                start the process.
                <img
                  src="1.png"
                  alt="Connect your Facebook Page screen"
                  className="mt-3 rounded-lg border border-gray-300 shadow-md w-full max-w-3xl mx-auto relative transition-transform duration-300 ease-in-out hover:scale-150 hover:z-10 cursor-zoom-in"
                />
              </li>
              <li>
                A Facebook window will pop up. Choose which pages you want
                ReplyMaster to access and click "Continue".
                <img
                  src="2.png"
                  alt="Choose pages to give access to"
                  className="mt-3 rounded-lg border border-gray-300 shadow-md w-full max-w-3xl mx-auto relative transition-transform duration-300 ease-in-out hover:scale-150 hover:z-10 cursor-zoom-in"
                />
              </li>
              <li>
                Review and approve the requested permissions. These are
                necessary for the AI to manage comments and messages on your
                behalf. Click "Save".
                <img
                  src="3.png"
                  alt="Review and save permissions"
                  className="mt-3 rounded-lg border border-gray-300 shadow-md w-full max-w-3xl mx-auto relative transition-transform duration-300 ease-in-out hover:scale-150 hover:z-10 cursor-zoom-in"
                />
              </li>
            </ol>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-red-700 mb-3">
              Troubleshooting: Why Don’t I See My Pages?
            </h3>
            <p className="text-gray-700 mb-4">
              If you’ve completed the steps above but your Pages Management
              screen is empty, it's almost always because you don't have full{" "}
              <strong className="font-semibold">admin access</strong> to the
              page on Facebook.
            </p>
            <img
              src="4.png"
              alt="No pages found screen"
              className="mt-2 rounded-lg border border-gray-300 shadow-md w-full max-w-lg mx-auto relative transition-transform duration-300 ease-in-out hover:scale-150 hover:z-10 cursor-zoom-in"
            />
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              How to Check if You’re a Page Admin
            </h3>
            <p className="text-gray-700 mb-4">
              Follow these steps to confirm your access level on Facebook:
            </p>
            <ol className="list-decimal list-inside space-y-6 text-gray-700">
              <li>
                Navigate to your Facebook Page and click on the{" "}
                <strong className="font-semibold">
                  Professional Dashboard
                </strong>{" "}
                button.
                <img
                  src="5.png"
                  alt="Navigate to Facebook page and professional dashboard"
                  className="mt-3 rounded-lg border border-gray-300 shadow-md w-full max-w-3xl mx-auto relative transition-transform duration-300 ease-in-out hover:scale-150 hover:z-10 cursor-zoom-in"
                />
              </li>
              <li>
                In the right-hand menu of the dashboard, find and click on{" "}
                <strong className="font-semibold">Page Access</strong>.
                <img
                  src="6.png"
                  alt="Professional Dashboard view with Page Access highlighted"
                  className="mt-3 rounded-lg border border-gray-300 shadow-md w-full max-w-3xl mx-auto relative transition-transform duration-300 ease-in-out hover:scale-150 hover:z-10 cursor-zoom-in"
                />
              </li>
              <li>
                Under{" "}
                <strong className="font-semibold">
                  People with Facebook Access
                </strong>
                , check if your name is listed with full admin controls. If you
                are an admin, it will show your profile picture and name here.
                <img
                  src="7.png"
                  alt="Page Access screen showing admin"
                  className="mt-3 rounded-lg border border-gray-300 shadow-md w-full max-w-3xl mx-auto relative transition-transform duration-300 ease-in-out hover:scale-150 hover:z-10 cursor-zoom-in"
                />
              </li>
              <li>
                If your name is not listed or doesn't show full control, you
                don’t have the required admin rights.
              </li>
            </ol>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              What to Do if You’re Not an Admin
            </h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>
                Ask an existing page admin to grant you full{" "}
                <strong className="font-semibold">Admin access</strong> from the
                'Page Access' settings.
              </li>
              <li>
                Once you have access, log out of ReplyMaster.ai and then log
                back in.
              </li>
              <li>
                After re-logging and re-connecting, follow the instructions from
                the beginning and choose your pages. Your pages should then
                appear automatically.
              </li>
            </ol>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-green-800 mb-4">Summary</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span className="text-gray-700">
                  If you don’t see your pages, it’s almost always an access
                  issue.
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span className="text-gray-700">
                  You must be an{" "}
                  <strong className="font-semibold">admin</strong> (not just an
                  editor or moderator) to connect pages.
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span className="text-gray-700">
                  After updating your access, always{" "}
                  <strong className="font-semibold">
                    log out and log back in
                  </strong>{" "}
                  to refresh permissions.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default HelpAndSupport;
