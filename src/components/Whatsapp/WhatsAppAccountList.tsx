"use client";
import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "react-toastify";

interface WhatsAppAccountListProps {
  accounts: any[];
  onSelect: (id: string) => void;
  refreshAccounts: () => void;
}

const WhatsAppAccountList: React.FC<WhatsAppAccountListProps> = ({
  accounts,
  onSelect,
  refreshAccounts,
}) => {
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [disconnectingId, setDisconnectingId] = useState<string | null>(null);
  const [confirmDisconnectId, setConfirmDisconnectId] = useState<string | null>(
    null
  );

  const isGlobalActionInProgress =
    connectingId !== null || confirmDisconnectId !== null;

  const handleUpdateConnectionStatus = async (
    id: string,
    status: "connected" | "disconnected"
  ) => {
    if (status === "connected") setConnectingId(id);
    if (status === "disconnected") setConfirmDisconnectId(id);

    try {
      const url = new URL(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/whatsapp-connection-update/${id}`
      );

      const response = await fetch(url.toString(), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ connectWhatsapp: status }),
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      toast.success(
        status === "connected"
          ? "WhatsApp connected successfully!"
          : "WhatsApp disconnected!"
      );

      refreshAccounts();
    } catch (error) {
      console.error("Connection update failed", error);
      toast.error(
        status === "connected"
          ? "Failed to connect WhatsApp"
          : "Failed to disconnect WhatsApp"
      );
    } finally {
      setConnectingId(null);
      setConfirmDisconnectId(null);
      setDisconnectingId(null);
    }
  };

  const handleConnectClick = (id: string) => {
    handleUpdateConnectionStatus(id, "connected");
  };

  const handleDisconnectTrigger = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDisconnectingId(id);
  };

  const handleDisconnectConfirm = () => {
    if (!disconnectingId) return;
    handleUpdateConnectionStatus(disconnectingId, "disconnected");
  };

  const cancelDelete = () => {
    setDisconnectingId(null);
  };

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
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleDisconnectConfirm}
            disabled={confirmDisconnectId !== null}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 flex items-center disabled:opacity-50 transition"
          >
            {confirmDisconnectId !== null
              ? "Disconnecting..."
              : "Yes, Disconnect"}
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

            const displayName =
              acc?.displayPhoneNumber ||
              acc?.verifiedName ||
              acc?.pageName ||
              "Unknown Account";

            return (
              <div
                key={acc._id}
                onClick={() => {
                  if (isConnected && !isGlobalActionInProgress) {
                    onSelect(acc._id);
                  }
                }}
                className={`
                  bg-gray-50 p-5 rounded-lg shadow-md border flex items-center justify-between transition
                  ${
                    !isConnected || isGlobalActionInProgress
                      ? "cursor-default"
                      : "cursor-pointer hover:shadow-lg hover:border-green-500"
                  }
                `}
              >
                {/* Left */}
                <div>
                  <h4 className="text-lg font-bold text-gray-800">
                    {displayName}
                  </h4>
                </div>

                {/* Right */}
                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      isConnected
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {isConnected ? "Active" : "Not Active"}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isConnected) handleDisconnectTrigger(acc._id, e);
                      else handleConnectClick(acc._id);
                    }}
                    disabled={isGlobalActionInProgress && !isLoadingThis}
                    className="flex items-center justify-center px-6 py-2 rounded-full bg-green-100 border border-green-700 text-green-800 hover:bg-green-200 disabled:opacity-50 transition"
                  >
                    {isLoadingThis
                      ? connectingId === acc._id
                        ? "Connecting..."
                        : "Disconnecting..."
                      : isConnected
                      ? "Disconnect"
                      : "Connect"}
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
