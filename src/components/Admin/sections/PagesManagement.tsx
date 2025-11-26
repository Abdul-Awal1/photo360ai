"use client";

import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsAppAccountListProps {
  accounts: any[];
  // Updated signatures to return Promise so we can handle loading states correctly
  onSelect: (id: string) => void;
  onConnect: (id: string) => Promise<void> | void;
  onDisconnect: (id: string) => Promise<void> | void;
}

const WhatsAppAccountList: React.FC<WhatsAppAccountListProps> = ({
  accounts,
  onSelect,
  onConnect,
  onDisconnect,
}) => {
  // --- Logic from PagesManagement ---
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [disconnectingId, setDisconnectingId] = useState<string | null>(null); // Triggers Modal
  const [confirmDisconnectId, setConfirmDisconnectId] = useState<string | null>(
    null
  ); // Triggers Loading Spinner

  // Helper to check if any action is currently in progress (global disable)
  const isGlobalActionInProgress =
    connectingId !== null || confirmDisconnectId !== null;

  // Handle Connect Click
  const handleConnectClick = async (id: string) => {
    setConnectingId(id);
    try {
      await onConnect(id);
    } catch (error) {
      console.error("Connection failed", error);
    } finally {
      setConnectingId(null);
    }
  };

  // Handle Disconnect Trigger (Opens Modal)
  const handleDisconnectTrigger = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDisconnectingId(id);
  };

  // Handle Actual Disconnect (Inside Modal)
  const handleDisconnectConfirm = async () => {
    if (!disconnectingId) return;

    const idToDisconnect = disconnectingId;
    setConfirmDisconnectId(idToDisconnect); // Start loading

    try {
      await onDisconnect(idToDisconnect);
      setDisconnectingId(null); // Close modal on success
    } catch (error) {
      console.error("Disconnection failed", error);
    } finally {
      setConfirmDisconnectId(null); // Stop loading
    }
  };

  const cancelDelete = () => {
    setDisconnectingId(null);
  };

  // --- Modal Component (Adapted from Reference) ---
  const DisconnectConfirmationModal = ({
    accountName,
  }: {
    accountName: string;
  }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Disconnect</h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to disconnect <b>{accountName}</b>? This action
          cannot be undone.
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={cancelDelete}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none transition"
          >
            Cancel
          </button>
          <button
            onClick={handleDisconnectConfirm}
            disabled={confirmDisconnectId !== null}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none flex items-center disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {confirmDisconnectId !== null ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Disconnecting...
              </>
            ) : (
              "Yes, Disconnect"
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-white rounded-lg shadow-md relative">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        WhatsApp Automation: Select an Account
      </h2>

      {accounts.length > 0 ? (
        <div className="space-y-4">
          {accounts.map((acc) => {
            const isConnected = acc.status === "connected";
            const isLoadingThis =
              connectingId === acc._id || confirmDisconnectId === acc._id;

            // Name Logic
            const displayName =
              acc?.displayPhoneNumber ||
              acc?.verifiedName ||
              acc?.pageName ||
              "Unknown Account";

            return (
              <div
                key={acc._id}
                onClick={() => {
                  // Only allow selection if connected and no global action is happening
                  if (isConnected && !isGlobalActionInProgress) {
                    onSelect(acc._id);
                  }
                }}
                className={`
                  bg-gray-50 p-5 rounded-lg shadow-md border transition-all flex items-center justify-between
                  ${
                    !isConnected || isGlobalActionInProgress
                      ? "cursor-default"
                      : "cursor-pointer hover:shadow-lg hover:border-green-500"
                  }
                  ${isGlobalActionInProgress ? "opacity-60" : "opacity-100"}
                `}
              >
                {/* Left Side: Account Info */}
                <div>
                  <h4 className="text-lg font-bold text-gray-800">
                    {displayName}
                  </h4>
                  {acc?.verifiedName && (
                    <span className="text-sm text-gray-500">
                      ({acc.verifiedName})
                    </span>
                  )}
                </div>

                {/* Right Side: Status & Dynamic Button */}
                <div className="flex items-center gap-4">
                  {/* Status Text Pill */}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      isConnected
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {isConnected ? "Active" : "Not Active"}
                  </span>

                  {/* The Single Dynamic Button (Styles from PagesManagement) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Stop row click
                      if (isConnected) {
                        handleDisconnectTrigger(acc._id, e);
                      } else {
                        handleConnectClick(acc._id);
                      }
                    }}
                    disabled={
                      isGlobalActionInProgress &&
                      connectingId !== acc._id &&
                      confirmDisconnectId !== acc._id
                    }
                    className={`
                      flex items-center justify-center px-6 py-2 rounded-full border transition-all text-sm font-medium
                      disabled:opacity-60 disabled:cursor-not-allowed
                      ${
                        isConnected
                          ? // Disconnect Style (Red/Green logic from reference usually keeps Green theme or switches to Red.
                            // Reference code used Green theme for both but changed text.
                            // I will stick to Reference Style: Green border/bg)
                            "border-green-700 bg-green-100 text-green-800 hover:bg-green-200 hover:shadow-md active:scale-95"
                          : // Connect Style
                            "border-green-700 bg-green-100 text-green-800 hover:bg-green-200 hover:shadow-md active:scale-95"
                      }
                    `}
                  >
                    {/* Spinner Logic */}
                    {isLoadingThis ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-5 w-5 text-green-700"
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
                        {connectingId === acc._id
                          ? "Connecting..."
                          : "Disconnecting..."}
                      </>
                    ) : (
                      <>{isConnected ? "Disconnect" : "Connect"}</>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // Empty State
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

      {/* Disconnect Confirmation Modal */}
      {disconnectingId && (
        <DisconnectConfirmationModal
          accountName={
            accounts.find((acc) => acc._id === disconnectingId)
              ?.displayPhoneNumber || "this account"
          }
        />
      )}
    </div>
  );
};

export default WhatsAppAccountList;
