"use client";
import React from "react";

interface FullPageLoaderProps {
  logoSrc?: string;
  message?: string;
}

const FullPageLoader: React.FC<FullPageLoaderProps> = ({
  logoSrc = "/logo-black.png",
  message = "Loading, please wait...",
}) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white dark:bg-gray-900 z-[9999]">
      {/* Logo or Spinner */}
      <div className="flex items-center justify-center mb-6">
        <img
          src={logoSrc}
          alt="Loading logo"
          width={80}
          height={80}
          className="w-20 h-20 object-contain animate-pulse"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.style.display = "none";
            const spinner = document.getElementById("fp-loader-spinner");
            if (spinner) spinner.style.display = "block";
          }}
        />

        {/* Hidden by default; shown if image fails */}
        <div
          id="fp-loader-spinner"
          className="hidden w-20 h-20 flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 50 50"
            className="w-12 h-12"
          >
            <path
              fill="currentColor"
              d="M43.94 25.09c0-10.4-8.43-18.83-18.83-18.83-10.4 0-18.83 8.43-18.83 18.83h4.07c0-8.17 6.59-14.76 14.76-14.76 8.17 0 14.76 6.59 14.76 14.76h4.07z"
            >
              <animateTransform
                attributeType="xml"
                attributeName="transform"
                type="rotate"
                from="0 25 25"
                to="360 25 25"
                dur="0.9s"
                repeatCount="indefinite"
              />
            </path>
          </svg>
        </div>
      </div>

      {/* Skeleton Bars */}
      <div className="w-64 space-y-3">
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
      </div>

      {/* Animated Loader Text */}
      <p className="mt-6 text-gray-600 dark:text-gray-300 text-sm tracking-wide animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default FullPageLoader;
