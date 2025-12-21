"use client";

import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import TelegramInboxWorkspace from "./TelegramInboxWorkspace";
import TelegramAccountSelector from "./TelegramAccountSelector";
const TelegramInboxAutomation: React.FC = () => {
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [connectingPageId, setConnectingPageId] = useState<string | null>(null);

  const selectedPage = pages.find((p) => p.pageId === selectedPageId);
  const DUMMY_PAGES: Page[] = [
    {
      pageId: "tele1",
      name: "Crypto Updates Bot",
      userName: "@CryptoUpdates_Bot",
      isConnected: true,
      isOwner: true,
    },
    {
      pageId: "tele2",
      name: "Customer Support",
      userName: "@MySupport_Bot",
      isConnected: false,
      isOwner: true,
    },
    {
      pageId: "tele3",
      name: "Marketing Channel",
      userName: "@Marketing_Bot",
      isConnected: true,
      isOwner: false,
      owner: "Admin_User_2",
    },
  ];

  useEffect(() => {
    // Simulate initial data fetch
    fetchTelegramPages();
  }, []);

  const fetchTelegramPages = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Replace with API call in future:
      // const res = await fetch(...)
      setPages(DUMMY_PAGES);
      setIsLoading(false);
    }, 800);
  };

  const handleConnect = async (page: Page) => {
    setConnectingPageId(page.pageId);

    // Simulate API call
    setTimeout(() => {
      // Replace with API call in future
      toast.success("Connected successfully");
      setPages((prev) =>
        prev.map((p) =>
          p.pageId === page.pageId ? { ...p, isConnected: true } : p
        )
      );
      setConnectingPageId(null);
    }, 1500);
  };

  const handleDisconnect = async (page: Page) => {
    setConnectingPageId(page.pageId);

    // Simulate API call
    setTimeout(() => {
      // Replace with API call in future
      toast.success("Disconnected successfully");
      setPages((prev) =>
        prev.map((p) =>
          p.pageId === page.pageId ? { ...p, isConnected: false } : p
        )
      );
      setConnectingPageId(null);
    }, 1500);
  };

  const handleLogin = () => {
    toast.info("Redirecting to Telegram auth...");
    // window.location.href = "YOUR_TELEGRAM_AUTH_URL";
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading Telegram data...</p>
        </div>
      ) : (
        <>
          {!selectedPageId ? (
            <TelegramAccountSelector
              pages={pages}
              connectingPageId={connectingPageId}
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
              onSelect={(id) => setSelectedPageId(id)}
              onLogin={handleLogin}
            />
          ) : (
            <TelegramInboxWorkspace
              page={selectedPage}
              onBack={() => setSelectedPageId(null)}
            />
          )}
        </>
      )}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
};

export default TelegramInboxAutomation;
