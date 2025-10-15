"use client";
import React from "react";

const WhatsAppChatSkeleton = () => {
  return (
    <div className="animate-pulse space-y-6">
      {/* 🔹 Header */}
      <div className="p-2 mb-4">
        <div className="flex items-center mb-3">
          <div className="w-4 h-4 bg-gray-300 rounded mr-2"></div>
          <div className="h-4 bg-gray-300 rounded w-32"></div>
        </div>
        <div className="h-5 bg-gray-300 rounded w-48"></div>
      </div>

      {/* 🔹 Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 xl:gap-6">
        {/* Conversations + Chat */}
        <div className="flex flex-row gap-6 xl:col-span-8 overflow-x-auto mb-5 xl:mb-0">
          {/* Conversations List */}
          <div className="w-1/3 min-w-[170px] bg-gray-50 p-2 rounded-lg border border-gray-200 flex flex-col h-[700px]">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                <div className="flex-grow">
                  <div className="h-3 bg-gray-300 rounded w-24 mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Box */}
          <div className="w-2/3 min-w-[300px] bg-white rounded-2xl shadow-lg flex flex-col h-[700px]">
            {/* Chat Header */}
            <div className="p-3 bg-gray-200 flex items-center rounded-t-2xl">
              <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
              <div className="h-4 bg-gray-300 rounded w-40"></div>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex ${
                    i % 2 === 0 ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`${
                      i % 2 === 0 ? "bg-green-100" : "bg-gray-100"
                    } rounded-lg p-3 w-40 h-4`}
                  ></div>
                </div>
              ))}
            </div>

            {/* Chat Footer */}
            <div className="p-3 bg-gray-200 rounded-b-2xl">
              <div className="h-3 bg-gray-300 rounded w-32"></div>
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="lg:col-span-4 space-y-8">
          {/* Automation Settings */}
          <div>
            <div className="h-5 bg-gray-300 rounded w-48 mb-4"></div>
            <div className="space-y-4">
              <div className="h-16 bg-gray-100 rounded-lg border"></div>
              <div className="h-16 bg-gray-100 rounded-lg border"></div>
            </div>
          </div>

          {/* Quick Replies */}
          <div>
            <div className="h-5 bg-gray-300 rounded w-44 mb-4"></div>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="p-3 border rounded-lg bg-gray-50 space-y-2"
                >
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
            <div className="mt-3 h-9 bg-gray-300 rounded-lg"></div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <div className="w-24 h-9 bg-gray-300 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppChatSkeleton;
