"use client";

import React from "react";

const WhatsAppAccountSkeleton: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        WhatsApp Automation: Select an Account
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="h-24 bg-gray-200 rounded-lg animate-pulse flex flex-col justify-center items-center"
          >
            <div className="h-4 w-1/2 bg-gray-300 rounded mb-2"></div>
            <div className="h-3 w-1/3 bg-gray-300 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatsAppAccountSkeleton;
