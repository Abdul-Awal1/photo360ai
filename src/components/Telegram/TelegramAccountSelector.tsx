"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaTelegram } from "react-icons/fa";
interface Page {
  pageId: string;
  name: string;
  userName: string;
  isConnected: boolean;
  isOwner: boolean;
  owner?: string;
}
interface AccountSelectorProps {
  pages: Page[];
  connectingPageId: string | null;
  onConnect: (page: Page) => void;
  onDisconnect: (page: Page) => void;
  onSelect: (id: string) => void;
  onLogin: () => void;
}
const TelegramAccountSelector: React.FC<AccountSelectorProps> = ({
  pages,
  connectingPageId,
  onConnect,
  onDisconnect,
  onSelect,
  onLogin,
}) => {
  if (!pages || pages.length < 1) {
    return (
      <div className="flex flex-col items-center justify-center h-[500px] text-center">
        <div className="mb-6 w-24 h-24 rounded-full flex items-center justify-center bg-[#229ED9] text-white text-5xl shadow-lg">
          <FaTelegram />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Connect Your Telegram Account First
        </h2>
        <p className="text-gray-600 mb-6 max-w-xs">
          To use Inbox Automation, please connect your Telegram account.
        </p>
        <button
          onClick={onLogin}
          className="flex items-center justify-center px-6 py-3 bg-[#229ED9] hover:bg-[#1c86b8] text-white text-lg font-semibold rounded-lg shadow-md transition"
        >
          <FaTelegram className="text-xl mr-2" />
          Connect with Telegram
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Telegram Inbox Automation: Select an Account
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((page) => (
          <div
            key={page.pageId}
            onClick={() => page.isConnected && onSelect(page.pageId)}
            className={`bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 transition-all flex flex-col justify-between ${
              page.isConnected
                ? "cursor-pointer hover:shadow-lg hover:border-[#229ED9]"
                : "opacity-70"
            }`}
          >
            <div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">
                {page.name}
              </h4>
              <p className="text-sm text-gray-500 mb-[5px]">{page.userName}</p>
              {page.isConnected && (
                <p className="text-sm text-gray-700 mb-4">
                  <span className="font-semibold">Connected By:</span>{" "}
                  {page.isOwner ? "You" : `Other (${page.owner})`}
                </p>
              )}
              <span
                className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  page.isConnected
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {page.isConnected ? "Connected" : "Disconnected"}
              </span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                page.isConnected ? onDisconnect(page) : onConnect(page);
              }}
              disabled={connectingPageId === page.pageId}
              className={`mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-wait ${
                page.isConnected
                  ? "bg-red-100 text-red-700 hover:bg-red-200"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              {connectingPageId === page.pageId ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Processing...</span>
                </>
              ) : page.isConnected ? (
                "Disconnect"
              ) : (
                "Connect"
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TelegramAccountSelector;
