"use client";

import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsAppAccountListProps {
  accounts: any[];
  onSelect: (id: string) => void;
}

const WhatsAppAccountList: React.FC<WhatsAppAccountListProps> = ({
  accounts,
  onSelect,
}) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        WhatsApp Automation: Select an Account
      </h2>

      {accounts.length > 0 ? (
        <>
          <div className="space-y-4">
            {accounts.length > 0 &&
              accounts.map((acc) => (
                <div
                  key={acc._id}
                  onClick={() => onSelect(acc?._id)}
                  className="bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 cursor-pointer hover:shadow-lg hover:border-green-500 transition-all flex items-center justify-between"
                >
                  <h4 className="text-lg font-bold text-gray-800">
                    {acc?.displayPhoneNumber}
                    {acc?.verifiedName ? ` (${acc?.verifiedName})` : ""}
                    {acc?.pageName ? ` - ${acc?.pageName}` : ""}
                  </h4>

                  <p
                    className={`font-semibold ${
                      acc.status === "connected"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {acc?.status === "connected"
                      ? "Connected"
                      : "Not Connected"}
                  </p>
                </div>
              ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col items-center justify-center py-12 px-6 bg-gray-50 border border-gray-200 rounded-lg">
            <FaWhatsapp className="w-26 h-26 text-gray-400 mb-4" />;
            <h3 className="text-xl font-semibold text-gray-700 mb-2 text-center">
              No WhatsApp Accounts Connected
            </h3>
            <p className="text-gray-500 text-center max-w-sm">
              It looks like you haven’t connected any WhatsApp account yet. To
              start automating your messages, please connect your WhatsApp
              account via ReplyMaster AI.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default WhatsAppAccountList;
