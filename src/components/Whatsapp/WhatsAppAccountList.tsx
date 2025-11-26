"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsAppAccountListProps {
  accounts: any[];
  onSelect: (id: string) => void;
  onConnect: (id: string) => void;
  onDisconnect: (id: string) => void;
}

const WhatsAppAccountList: React.FC<WhatsAppAccountListProps> = ({
  accounts,
  onSelect,
  onConnect,
  onDisconnect,
}) => {
  // Check if any account in the list is in a disconnected state
  const anyDisconnected = accounts.some((acc) => acc.status !== "connected");

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        WhatsApp Automation: Select an Account
      </h2>

      {accounts.length > 0 ? (
        <div className="space-y-4">
          {accounts.map((acc) => {
            const isDisconnected = acc.status !== "connected";

            const isDisabled = anyDisconnected && !isDisconnected;

            return (
              <div
                key={acc._id}
                onClick={() => {
                  if (!isDisconnected && !isDisabled) {
                    onSelect(acc._id);
                  }
                }}
                className={`
                  bg-gray-50 p-5 rounded-lg shadow-md border transition-all flex items-center justify-between
                  ${
                    isDisabled || isDisconnected
                      ? "cursor-default"
                      : "cursor-pointer hover:shadow-lg hover:border-green-500"
                  }
                  ${isDisabled ? "opacity-50" : "opacity-100"}
                `}
              >
                {/* Left Side: Account Info */}
                <h4 className="text-lg font-bold text-gray-800">
                  {acc?.displayPhoneNumber}
                  {acc?.verifiedName ? ` (${acc?.verifiedName})` : ""}
                  {acc?.pageName ? ` - ${acc?.pageName}` : ""}
                </h4>

                {/* Right Side: Status & Single Button */}
                <div className="flex items-center gap-4">
                  <p
                    className={`font-semibold ${
                      isDisconnected ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {isDisconnected ? "Not Connected" : "Connected"}
                  </p>

                  {/* The Single Dynamic Button */}
                  <button
                    disabled={isDisabled}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevents triggering the row selection
                      if (isDisconnected) {
                        onConnect(acc._id);
                      } else {
                        onDisconnect(acc._id);
                      }
                    }}
                    className={`px-4 py-2 text-white rounded-md transition font-medium
                      ${
                        isDisabled
                          ? "bg-gray-400 cursor-not-allowed"
                          : isDisconnected
                          ? "bg-green-600 hover:bg-green-700 shadow-sm"
                          : "bg-red-500 hover:bg-red-600 shadow-sm"
                      }
                    `}
                  >
                    {isDisconnected ? "Connect" : "Disconnect"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 px-6 bg-gray-50 border border-gray-200 rounded-lg">
          <FaWhatsapp className="w-16 h-16 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2 text-center">
            No WhatsApp Accounts Connected
          </h3>
          <p className="text-gray-500 text-center max-w-sm">
            It looks like you haven’t connected any WhatsApp account yet. To
            start automating your messages, please connect your WhatsApp account
            via ReplyMaster AI.
          </p>
        </div>
      )}
    </div>
  );
};

export default WhatsAppAccountList;
