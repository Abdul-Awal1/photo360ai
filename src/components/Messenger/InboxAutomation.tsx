"use client";
import React, { useState, useEffect, useRef } from "react";
import { FaFacebook } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import InboxConfirmationModal from "./InboxConfirmationModal";
import AddQuickReplyModalInbox from "../Dashboard/Common/AddQuickReplyModalInbox";

// Define the structure of a Page object, similar to PagesManagement

interface Page {
  _id: string;
  pageId: string;
  name: string;
  isConnected: boolean;
  photo?: string;
  isOwner?: boolean;
}
interface InboxAutomationProps {
  pages?: Page[];
}
const InboxAutomation: React.FC<InboxAutomationProps> = ({ pages }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isPageSubscribed, setIsPageSubscribed] = useState(false); // Used to trigger a data refetch
  const [connectingPageId, setConnectingPageId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConversations, setSelectedConversations] = useState<any[]>([]);
  const [avatar, setAvatar] = useState<string | Blob>(String);
  const [name, setName] = useState<string | null>(null);
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [aiSettings, setAiSettings] = useState({});
  const [showConnectModal, setShowConnectModal] = useState<Page | null>(null);
  const [showDisconnectModal, setShowDisconnectModal] = useState<Page | null>(
    null
  );
  const [questionAnswer, setQuestionAnswer] = useState([
    { question: "", answer: "" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  // CHANGE 2: Add this ref to control scrolling
  const messagesEndRef = useRef<HTMLDivElement>(null);
  // CHANGE 3: Add this useEffect to auto-scroll when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedConversations]);
  useEffect(() => {
    setIsLoading(false);
  }, []);

  const handleFBLogin = () => {
    toast.info("Redirecting to Facebook for authentication...");
  };

  // CHANGE 4: Update this useEffect
  useEffect(() => {
    if (selectedPageId) {
      // We clear the chat window ONLY when the Page ID changes
      setSelectedConversations([]);
      setAvatar("");
      setName(null);
      setSelectedConversationId(null);

      fetchConversationsUserList();
      getInboxSettingsData();
    }
  }, [selectedPageId]);

  const fetchConversationsUserList = async () => {
    if (!selectedPageId) return;

    // setLoadingConversations(true);

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER +
          `/api/v1/messenger/conversations?pageId=${selectedPageId}`,

        {
          method: "GET",

          credentials: "include",
        }
      );

      const data = await res.json();

      if (data.status === 200) {
        setConversations(data.conversations);

        // setSelectedConversations([]);

        // setAvatar("");

        // setName(null);
      } else {
        toast.error(data.message || "Failed to load conversations.");
      }
    } catch (err) {
      toast.error("Error fetching conversations.");
    } finally {
      setLoadingConversations(false);
    }
  };

  const fetchConversationsByUser = async (userId: String) => {
    if (!selectedPageId) return;

    setLoadingConversations(true);

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER +
          `/api/v1/messenger/messages?pageId=${selectedPageId}&userId=${userId}`,

        {
          method: "GET",

          credentials: "include",
        }
      );

      const data = await res.json();

      if (data.status === 200) {
        setSelectedConversations(data.messages);
      } else {
        toast.error(data.message || "Failed to load conversations.");
      }
    } catch (err) {
      toast.error("Error fetching conversations.");
    } finally {
      setLoadingConversations(false);
    }
  };

  const getInboxSettingsData = async () => {
    if (!selectedPageId) {
      // toast.error("Please select a page first!");

      return;
    }

    setIsLoading(true);

    try {
      // Replace with your actual API endpoint to get pages

      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER +
          "/api/v1/pages/get-page-info-for-messenger-inbox",

        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ id: selectedPageId }),
        }
      );

      const data = await res.json();

      if (data.status === 200) {
        console.log("Find the ID ", data);

        // setPages(data.pages); // Assuming the API returns { success: true, pages: [...] }

        setAiSettings(data.data);
      } else {
        toast.error(data.message || "Failed to load pages.");
      }
    } catch (error) {
      toast.error("An error occurred while fetching pages.");
    } finally {
      setIsLoading(false);

      setIsPageSubscribed(false); // Reset the refetch trigger
    }
  };
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    if (!selectedPageId || !selectedConversationId) {
      toast.error("Recipient or Page not selected.");
      return;
    }

    try {
      const payload = {
        recipientId: selectedConversationId,
        message: inputMessage,
        pageId: selectedPageId,
      };

      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER +
          "/api/v1/messenger/send-message",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (data.status === 200) {
        setInputMessage("");
        await fetchConversationsByUser(selectedConversationId);
        fetchConversationsUserList();
        toast.success("Message sent!");
      } else {
        toast.error(data.message || "Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while sending the message.");
    }
  };
  // Optional: Handle 'Enter' key press
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };
  const fetchPages = async () => {
    setIsLoading(true);

    try {
      // Replace with your actual API endpoint to get pages

      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER + "/api/v1/fb/pages",

        {
          method: "POST",

          headers: { "Content-Type": "application/json" },

          credentials: "include",
        }
      );

      const data = await res.json();

      if (data.status === 200) {
        // setPages(data.pages); // Assuming the API returns { success: true, pages: [...] }
      } else {
        toast.error(data.message || "Failed to load pages.");
      }
    } catch (error) {
      toast.error("An error occurred while fetching pages.");
    } finally {
      setIsLoading(false);

      setIsPageSubscribed(false); // Reset the refetch trigger
    }
  };

  const handleClickConnectPage = async (page: Page) => {
    setConnectingPageId(page.pageId);

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER + "/api/v1/fb/subscribe",

        {
          method: "POST",

          headers: { "Content-Type": "application/json" },

          body: JSON.stringify({ pageId: page.pageId }),

          credentials: "include",
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success(`${page.name} connected successfully!`);

        setIsPageSubscribed(true); // Trigger a refetch
      } else {
        toast.error(data.message || `Failed to connect ${page.name}`);
      }
    } catch (error) {
      toast.error(`An error occurred while connecting ${page.name}`);
    } finally {
      setConnectingPageId(null);
    }
  };

  const handleClickDisconnectPage = async (page: Page) => {
    setConnectingPageId(page.pageId); // Using the same state for loading indicator

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER + "/api/v1/fb/disconnect-page",

        {
          method: "POST",

          headers: { "Content-Type": "application/json" },

          body: JSON.stringify({ pageId: page.pageId }),

          credentials: "include",
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success(`${page.name} disconnected successfully!`);

        setIsPageSubscribed(true); // Trigger a refetch
      } else {
        toast.error(data.message || `Failed to disconnect ${page.name}`);
      }
    } catch (error) {
      toast.error(`An error occurred while disconnecting ${page.name}`);
    } finally {
      setConnectingPageId(null);
    }
  };

  const selectedPage = pages?.find((p) => p.pageId === selectedPageId);

  const saveAiSettings = async () => {
    if (!selectedPageId) {
      toast.error("Please select a page first!");

      return;
    }

    const payload = {
      pageId: selectedPageId,
      isMessangerAutoReplyEnable: aiSettings?.isMessangerAutoReplyEnable,
      messangerAutoReplyDelay: aiSettings?.messangerAutoReplyDelay, // in minutes/seconds as per your backend
      messangerAutoReplyMaxLimit: aiSettings?.messangerAutoReplyMaxLimit,
      triger: aiSettings?.triger,
      isMessangerKeywordsDetectEnable:
        aiSettings?.isMessangerKeywordsDetectEnable,
      isMessangerKeywords: aiSettings?.isMessangerKeywords,
      aiClosingMessage: aiSettings?.aiClosingMessage,
      aiWelcomeMessage: aiSettings?.aiWelcomeMessage,
      messangerAutoReplyDelayType: aiSettings.messangerAutoReplyDelayType,
    };

    // console.log("PayLoad 1111111111", payload);

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER +
          "/api/v1/pages/update-page-info-for-messenger-inbox",

        {
          method: "POST",

          headers: { "Content-Type": "application/json" },

          body: JSON.stringify(payload),

          credentials: "include", // if you need cookies/session
        }
      );

      const data = await res.json();

      if (data.status === 200) {
        toast.success(data.message || "Settings updated successfully!");
      } else {
        toast.error(data.message || "Failed to update settings.");
      }
    } catch (error: any) {
      toast.error("An error occurred while saving settings.");

      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <p className="text-lg text-gray-600">Loading your pages...</p>
      </div>
    );
  }
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* If no pages are connected */}

      {!pages || pages.length < 1 ? (
        <div className="flex flex-col items-center justify-center h-[500px] text-center">
          <FaFacebook className="text-blue-600 text-6xl mb-4" />

          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Connect Your Facebook Page
          </h2>

          <p className="text-gray-600 mb-6">
            To use Inbox Automation, please connect at least one Facebook page.
          </p>

          <button
            onClick={handleFBLogin}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition"
          >
            <FaFacebook className="text-xl" />
            Connect with Facebook
          </button>
        </div>
      ) : (
        <>
          {!selectedPageId && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Inbox Automation: Select a Page
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pages.map((page) => (
                  <div
                    key={page.pageId}
                    onClick={() =>
                      page.isConnected && setSelectedPageId(page.pageId)
                    }
                    className={`bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 transition-all flex flex-col justify-between ${
                      page.isConnected
                        ? "cursor-pointer hover:shadow-lg hover:border-indigo-500"
                        : "opacity-80 cursor-not-allowed"
                    }`}
                  >
                    <div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">
                        {page.name}
                      </h4>

                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          page.isConnected
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {page.isConnected ? "Connected" : "Disconnected"}
                      </span>
                      {page.isConnected && (
                        <p className="text-sm text-gray-700 mb-4">
                          <span className="font-semibold">Connected By:</span>{" "}
                          {page.isOwner ? "You" : `Other (${page.owner})`}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();

                        if (page.isConnected) {
                          setShowDisconnectModal(page); // open disconnect popup
                        } else {
                          setShowConnectModal(page); // open connect popup
                        }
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
          )}
        </>
      )}

      {/* If connected and a page is selected */}

      {selectedPageId && (
        <div>
          {/* This is your existing UI for displaying conversations and settings */}

          {/* It should now work correctly with the selected `selectedPage` object */}

          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Inbox Message Automation
          </h2>

          <div className="flex flex-col xl:grid xl:grid-cols-12 gap-6">
            <div className="flex flex-row lg:col-span-8 gap-6">
              <div className="w-1/3 bg-gray-50 p-2 rounded-lg border border-gray-200 flex flex-col h-[700px]">
                <div className="p-2 mb-2">
                  <button
                    onClick={() => setSelectedPageId(null)}
                    className="flex items-center text-sm text-indigo-600 hover:text-indigo-800 font-semibold mb-3"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 19l-7-7 7-7"
                      ></path>
                    </svg>
                    Back to Pages
                  </button>

                  <h3 className="text-lg font-bold text-gray-800 truncate">
                    {selectedPage?.name}
                  </h3>
                </div>

                <div className="flex-grow overflow-y-auto">
                  {loadingConversations ? (
                    <p className="text-center text-gray-500">
                      Loading conversations...
                    </p>
                  ) : conversations.length > 0 ? (
                    conversations.map((convo) => (
                      <div
                        key={convo.senderId}
                        onClick={() => {
                          fetchConversationsByUser(convo.senderId);

                          setSelectedConversationId(convo.senderId);

                          setAvatar(convo.avatar);

                          setName(convo.senderName);
                        }}
                        className={`p-3 mb-1 rounded-lg cursor-pointer flex items-start space-x-3 ${
                          selectedConversationId === convo.senderId
                            ? "bg-indigo-100"
                            : "hover:bg-gray-200"
                        }`}
                      >
                        <img
                          src={convo.avatar}
                          alt={convo.senderName}
                          className="w-10 h-10 rounded-full"
                        />

                        <div className="flex-grow overflow-hidden">
                          <div className="flex justify-between items-center">
                            <p className="font-semibold text-sm truncate">
                              {convo.senderName}
                            </p>

                            <p className="text-xs text-gray-500">
                              {new Date(
                                convo.lastMessageTime
                              ).toLocaleTimeString()}
                            </p>
                          </div>

                          <div className="flex justify-between items-start">
                            <p className="text-xs text-gray-600 truncate">
                              {convo.lastMessage}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-400">
                      No conversations yet
                    </p>
                  )}
                </div>
              </div>

              {/* Chat Window */}

              <div className="w-2/3 bg-white rounded-2xl shadow-lg flex flex-col h-[700px]">
                {selectedConversations ? (
                  <>
                    <>
                      <div className="p-4 border-b flex items-center">
                        {avatar && name ? (
                          <>
                            <img
                              src={avatar}
                              alt="User"
                              className="w-10 h-10 rounded-full mr-3"
                            />

                            <div>
                              <p className="font-semibold">{name}</p>

                              <p className="text-xs text-gray-500">
                                Active now
                              </p>
                            </div>
                          </>
                        ) : (
                          <p className="text-gray-400 italic">
                            No user selected
                          </p>
                        )}
                      </div>

                      <div className="flex-grow p-4 overflow-y-auto">
                        {selectedConversations.map((msg) => {
                          const isFromPage = msg.isFromPage; // true if AI/Page, false if user

                          const alignment = isFromPage
                            ? "justify-end"
                            : "justify-start";

                          const bgColor = isFromPage
                            ? "bg-blue-500 text-white"
                            : "bg-gray-200 text-gray-800";

                          const borderRadius = isFromPage
                            ? "rounded-l-lg rounded-br-lg"
                            : "rounded-r-lg rounded-bl-lg";

                          return (
                            <div
                              key={msg.id}
                              className={`flex ${alignment} mb-4`}
                            >
                              <div
                                className={`${bgColor} p-3 ${borderRadius} max-w-xs`}
                              >
                                {msg.text ? (
                                  msg.text
                                ) : msg.photos?.length ? (
                                  <img
                                    src={msg.photos[0]}
                                    alt="sent media"
                                    className="rounded-md"
                                  />
                                ) : (
                                  "(No content)"
                                )}
                              </div>
                            </div>
                          );
                        })}
                        {/* CHANGE 6: Add this invisible div at the bottom of the message list */}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Messenger-style input field previous */}

                      {/* <div className="p-4 border-t bg-white flex items-center space-x-3">
                        Emoji Icon
                        <button className="text-gray-500 hover:text-gray-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="w-6 h-6"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15.182 11.318a4 4 0 11-6.364 0M9.75 9.75h.008v.008H9.75V9.75zm4.5 0h.008v.008h-.008V9.75zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </button>
                        Message Input
                        <input
                          type="text"
                          placeholder="Aa"
                          className="flex-grow bg-gray-100 px-4 py-2 rounded-full text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        Like Icon
                        <button className="text-blue-500 hover:text-blue-600 transition">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            className="w-6 h-6"
                          >
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        Send Icon
                        <button className="text-blue-500 hover:text-blue-600 transition">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            className="w-6 h-6"
                          >
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                          </svg>
                        </button>
                      </div> */}
                      {/* Messenger-style input field */}
                      <div className="p-4 border-t bg-white flex items-center space-x-3">
                        {/* Message Input */}
                        <input
                          type="text"
                          placeholder="Aa"
                          value={inputMessage}
                          onChange={(e) => setInputMessage(e.target.value)}
                          onKeyDown={handleKeyDown}
                          className="flex-grow bg-gray-100 px-4 py-2 rounded-full text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Send Icon Button */}
                        <button
                          onClick={handleSendMessage}
                          disabled={!inputMessage.trim()}
                          className={`transition ${
                            inputMessage.trim()
                              ? "text-blue-500 hover:text-blue-600 cursor-pointer"
                              : "text-gray-400 cursor-not-allowed"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            className="w-6 h-6"
                          >
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                          </svg>
                        </button>
                      </div>
                    </>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    Select a conversation to view
                  </div>
                )}
              </div>
            </div>

            {/* Settings */}

            <div className="lg:col-span-4 space-y-8">
              {/* 1. Overall Automation & Rate Limiting */}
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Automation & Rate Limiting
                </h3>

                <div className="p-4 bg-gray-50 rounded-lg border space-y-4">
                  {/* 1. Enable/Disable Inbox Auto-Reply */}
                  <div className="flex items-center">
                    <label
                      htmlFor="isMessangerAutoReplyEnable"
                      className="flex-grow text-gray-700 font-medium"
                    >
                      Enable Inbox Auto-Reply:
                    </label>

                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        id="isMessangerAutoReplyEnable"
                        className="sr-only peer"
                        checked={aiSettings?.isMessangerAutoReplyEnable}
                        onChange={(e) =>
                          setAiSettings({
                            ...aiSettings,

                            isMessangerAutoReplyEnable: e.target.checked,
                          })
                        }
                      />

                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  {/* 2. Reply Cooldown (Time interval of message reply) */}
                  {/* <div className="flex items-center justify-between">
                    <label className="text-gray-700 font-medium">
                      Minimum Reply Cooldown:
                    </label>

                    <div className="flex space-x-2 w-1/2">
                      <input
                        type="number"
                        min="0"
                        className="shadow border rounded-lg w-2/3 py-2 px-3 text-gray-700"
                        value={aiSettings.messangerAutoReplyDelay || 0}
                        onChange={(e) => {
                          const value = Math.max(
                            0,

                            parseInt(e.target.value, 10) || 0
                          );

                          setAiSettings({
                            ...aiSettings,

                            messangerAutoReplyDelay: value,
                          });
                        }}
                      />

                      <select
                        className="shadow border rounded-lg w-1/3 py-2 px-3 text-gray-700"
                        value={
                          aiSettings.messangerAutoReplyDelayType || "seconds"
                        }
                        onChange={(e) => {
                          const newType = e.target.value;

                          setAiSettings({
                            ...aiSettings,

                            messangerAutoReplyDelayType: newType,
                          });
                        }}
                      >
                        <option value="seconds">seconds</option>

                        <option value="minutes">minutes</option>

                        <option value="hours">hours</option>

                        <option value="days">days</option>
                      </select>
                    </div>
                  </div> */}
                  {/* 3. Total AI message reply count */}
                  {/* <div>
                    <label
                      htmlFor="messangerAutoReplyMaxLimit"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Max AI Replies per Conversation:
                    </label>

                    <input
                      id="messangerAutoReplyMaxLimit"
                      type="number"
                      min="1"
                      max="20"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings?.messangerAutoReplyMaxLimit}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,

                          messangerAutoReplyMaxLimit: Math.max(
                            1,

                            parseInt(e.target.value, 10)
                          ),
                        })
                      }
                    />

                    <p className="text-xs text-gray-500 mt-1">
                      Set a limit on consecutive AI replies before handover.
                    </p>
                  </div> */}
                  <div>
                    <label
                      htmlFor="aiWelcomeMessage"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      AI Welcome Message
                    </label>

                    <textarea
                      id="aiWelcomeMessage"
                      rows="2"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings?.aiWelcomeMessage}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,

                          aiWelcomeMessage: e.target.value,
                        })
                      }
                    ></textarea>

                    {/* <p className="text-xs text-gray-500 mt-1">
                      This message is sent to the user when the conversation is
                      handed over to a human agent.
                    </p> */}
                  </div>
                </div>
              </div>
              {/* 4, 5, 6. Human Escalation Settings */}
              <div>
                {/* <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Human Escalation
                </h3> */}

                {/* <div className="p-4 bg-gray-50 rounded-lg border space-y-4">
                  4. Escalation Trigger
                  <div>
                    <label
                      htmlFor="triger"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Escalation Trigger:
                    </label>

                    <select
                      id="triger"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings?.triger}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,

                          triger: e.target.value,
                        })
                      }
                    >
                      <option value={"KEYWORDS_DETECTED"}>
                        Keywords detected
                      </option>

                      <option value={"AI_CANNOT_ANSWER"}>
                        AI cannot answer
                      </option>

                      <option value={"MAX_REPLIES_REACHED"}>
                        Max replies reached
                      </option>

                      <option value={"USER_REQUESTS_HUMAN"}>
                        User explicitly requests human
                      </option>
                    </select>
                  </div>
                  6. Keyword Detection Toggle and Input
                  <div>
                    <div className="flex items-center mb-2">
                      <label
                        htmlFor="isMessangerKeywordsDetectEnable"
                        className="flex-grow text-gray-700 font-medium"
                      >
                        Enable Keyword Detection:
                      </label>

                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          id="isMessangerKeywordsDetectEnable"
                          className="sr-only peer"
                          checked={aiSettings?.isMessangerKeywordsDetectEnable}
                          onChange={(e) =>
                            setAiSettings({
                              ...aiSettings,

                              isMessangerKeywordsDetectEnable: e.target.checked,
                            })
                          }
                        />

                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <label
                      htmlFor="isMessangerKeywords"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Escalation Keywords (comma-separated):
                    </label>

                    <textarea
                      id="isMessangerKeywords"
                      rows="2"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings?.isMessangerKeywords}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,

                          isMessangerKeywords: e.target.value,
                        })
                      }
                      disabled={!aiSettings?.isMessangerKeywords}
                    ></textarea>

                    <p className="text-xs text-gray-500 mt-1">
                      Messages containing these words trigger a human handover
                      and notification.
                    </p>
                  </div>
                  5. Closing Message (Fallback)
                  <div>
                    <label
                      htmlFor="aiClosingMessage"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      AI Closing Message (when escalating/failing to answer):
                    </label>

                    <textarea
                      id="aiClosingMessage"
                      rows="2"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings?.aiClosingMessage}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,

                          aiClosingMessage: e.target.value,
                        })
                      }
                    ></textarea>

                    <p className="text-xs text-gray-500 mt-1">
                      This message is sent to the user when the conversation is
                      handed over to a human agent.
                    </p>
                  </div>
                </div> */}

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Add Quick Reply
                </button>

                <div className="mt-4 flex justify-end ">
                  <button
                    onClick={saveAiSettings}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow transition duration-200"
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showConnectModal && (
        <InboxConfirmationModal
          title="Connect Page for Inbox"
          message={`Are you sure you want to connect the page "${showConnectModal.name}" for Inbox Automation?`}
          confirmText="Yes, Connect"
          loading={connectingPageId === showConnectModal.pageId}
          onCancel={() => setShowConnectModal(null)}
          onConfirm={() => {
            handleClickConnectPage(showConnectModal);

            setShowConnectModal(null);
          }}
        />
      )}

      {showDisconnectModal && (
        <InboxConfirmationModal
          title="Disconnect Page from Inbox"
          message={`If you disconnect "${showDisconnectModal.name}", this page will also be disconnected from Post Automation. Are you sure?`}
          confirmText="Yes, Disconnect"
          loading={connectingPageId === showDisconnectModal.pageId}
          onCancel={() => setShowDisconnectModal(null)}
          onConfirm={() => {
            handleClickDisconnectPage(showDisconnectModal);

            setShowDisconnectModal(null);
          }}
        />
      )}

      {isModalOpen && (
        <AddQuickReplyModalInbox
          onClose={() => setIsModalOpen(false)}
          onSave={(newReplies) => {
            setQuestionAnswer([...questionAnswer, ...newReplies]);

            setIsModalOpen(false);
          }}
        />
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
export default InboxAutomation;
