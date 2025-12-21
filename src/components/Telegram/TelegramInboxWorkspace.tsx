"use client";
import React, { useState, useEffect } from "react";
import { IoSend } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";
import AddTelegramQuickReplyModal from "./AddTelegramQuickReplyModal";
interface InboxWorkspaceProps {
  page: Page | undefined;
  onBack: () => void;
}
interface Page {
  pageId: string;
  name: string;
  userName: string;
  isConnected: boolean;
  isOwner: boolean;
  owner?: string;
}

interface Conversation {
  senderId: string;
  senderName: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
}
interface Message {
  id: string;
  text?: string;
  photos?: string[];
  isFromPage: boolean;
  timestamp: string;
}
interface AiSettings {
  isMessangerAutoReplyEnable: boolean;
  messangerAutoReplyDelay: number;
  messangerAutoReplyUnit: string;
  messangerAutoReplyMaxLimit: number;
  triger: string;
  isMessangerKeywordsDetectEnable: boolean;
  isMessangerKeywords: string;
  aiClosingMessage: string;
}
const TelegramInboxWorkspace: React.FC<InboxWorkspaceProps> = ({
  page,
  onBack,
}) => {
  // State for workspace logic
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [activeUser, setActiveUser] = useState<{
    name: string;
    avatar: string;
  } | null>(null);
  const [aiSettings, setAiSettings] = useState<AiSettings>({
    isMessangerAutoReplyEnable: true,
    messangerAutoReplyDelay: 0,
    messangerAutoReplyUnit: "seconds",
    messangerAutoReplyMaxLimit: 5,
    triger: "AI_CANNOT_ANSWER",
    isMessangerKeywordsDetectEnable: false,
    isMessangerKeywords: "",
    aiClosingMessage: "",
  });
  const MOCK_CONVERSATIONS: Conversation[] = [
    {
      senderId: "user_001",
      senderName: "Alice Smith",
      avatar: "https://placehold.co/40x40/229ED9/FFFFFF?text=AS",
      lastMessage: "What are your support hours?",
      lastMessageTime: new Date().toISOString(),
    },
    {
      senderId: "user_002",
      senderName: "Bob Jones",
      avatar: "https://placehold.co/40x40/F472B6/FFFFFF?text=BB",
      lastMessage: "/start",
      lastMessageTime: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      senderId: "user_003",
      senderName: "Charlie Day",
      avatar: "https://placehold.co/40x40/0A66C2/FFFFFF?text=CD",
      lastMessage: "I need to speak to a human.",
      lastMessageTime: new Date(Date.now() - 86400000).toISOString(),
    },
  ];

  const MOCK_SETTINGS: AiSettings = {
    isMessangerAutoReplyEnable: true,
    messangerAutoReplyDelay: 5,
    messangerAutoReplyUnit: "seconds",
    messangerAutoReplyMaxLimit: 3,
    triger: "AI_CANNOT_ANSWER",
    isMessangerKeywordsDetectEnable: true,
    isMessangerKeywords: "urgent, help, manager",
    aiClosingMessage: "Connecting you to an agent...",
  };
  const MOCK_MESSAGES: Record<string, Message[]> = {
    user_001: [
      { id: "m1", text: "Hello!", isFromPage: false, timestamp: "10:00 AM" },
      {
        id: "m2",
        text: "Hi Alice! How can I help?",
        isFromPage: true,
        timestamp: "10:01 AM",
      },
      {
        id: "m3",
        text: "What are your support hours?",
        isFromPage: false,
        timestamp: "10:02 AM",
      },
    ],
    user_002: [
      { id: "m1", text: "/start", isFromPage: false, timestamp: "9:00 AM" },
      {
        id: "m2",
        text: "Welcome to our bot!",
        isFromPage: true,
        timestamp: "9:00 AM",
      },
    ],
    user_003: [
      {
        id: "m1",
        text: "My order is stuck.",
        isFromPage: false,
        timestamp: "Yesterday",
      },
      {
        id: "m2",
        text: "I need to speak to a human.",
        isFromPage: false,
        timestamp: "Yesterday",
      },
    ],
  };
  const [questionAnswer, setQuestionAnswer] = useState<
    { question: string; answer: string }[]
  >([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    if (page?.pageId) {
      fetchConversations();
      fetchSettings();
    }
  }, [page]);

  // --- DUMMY API SIMULATIONS ---

  const fetchConversations = async () => {
    if (!page?.pageId) return;
    setLoadingConversations(true);

    // Simulate API delay
    setTimeout(() => {
      // Replace with API call in future:
      // const res = await fetch(...)
      // const data = await res.json()
      setConversations(MOCK_CONVERSATIONS);
      setLoadingConversations(false);
    }, 600);
  };

  const fetchSettings = async () => {
    if (!page?.pageId) return;

    // Simulate API delay
    setTimeout(() => {
      // Replace with API call in future
      setAiSettings(MOCK_SETTINGS);
    }, 400);
  };

  const fetchMessages = async (userId: string) => {
    if (!page?.pageId) return;

    // Simulate API delay
    setTimeout(() => {
      // Replace with API call in future
      const userMessages = MOCK_MESSAGES[userId] || [];
      setMessages(userMessages);
    }, 300);
  };

  const saveSettings = async () => {
    if (!page?.pageId) return;

    // Simulate API call
    const promise = new Promise((resolve) => setTimeout(resolve, 800));

    toast.promise(promise, {
      pending: "Saving settings...",
      success: "Settings updated successfully 👌",
      error: "Failed to update settings mj",
    });
  };

  const saveAiSettings = async () => {
    if (!selectedPageId) {
      toast.error("Please select a page first!");
      return;
    }
    // Simulate API save
    toast.info("Saving settings...");
    setTimeout(() => {
      toast.success("Settings updated successfully!");
      console.log("Saved Payload:", {
        pageId: selectedPageId,
        ...aiSettings,
      });
    }, 1000);
  };
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Telegram Inbox Message Automation
      </h2>

      <div className="flex flex-col xl:grid xl:grid-cols-12 gap-6">
        {/* Chat Section */}
        <div className="flex flex-row lg:col-span-8 gap-6">
          {/* List */}
          <div className="w-1/3 bg-gray-50 p-2 rounded-lg border border-gray-200 flex flex-col h-[700px]">
            <div className="p-2 mb-2">
              <button
                onClick={onBack}
                className="flex items-center text-sm text-[#229ED9] hover:text-[#1c86b8] font-semibold mb-3"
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
                {page?.name}
              </h3>
            </div>
            <div className="flex-grow overflow-y-auto">
              {loadingConversations ? (
                <p className="text-center text-gray-500 mt-4">Loading...</p>
              ) : conversations.length > 0 ? (
                conversations.map((convo) => (
                  <div
                    key={convo.senderId}
                    onClick={() => {
                      fetchMessages(convo.senderId);
                      setSelectedConversationId(convo.senderId);
                      setActiveUser({
                        name: convo.senderName,
                        avatar: convo.avatar,
                      });
                    }}
                    className={`p-3 mb-1 rounded-lg cursor-pointer flex items-start space-x-3 ${
                      selectedConversationId === convo.senderId
                        ? "bg-blue-100"
                        : "hover:bg-gray-200"
                    }`}
                  >
                    <img
                      src={convo.avatar || "https://placehold.co/40x40"}
                      alt={convo.senderName}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-grow overflow-hidden">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-sm truncate">
                          {convo.senderName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {convo.lastMessageTime
                            ? new Date(
                                convo.lastMessageTime
                              ).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : ""}
                        </p>
                      </div>
                      <p className="text-xs text-gray-600 truncate">
                        {convo.lastMessage}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400 mt-4">
                  No conversations
                </p>
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className="w-2/3 bg-[#E5DDD5] bg-opacity-30 rounded-2xl shadow-lg flex flex-col h-[700px] border border-gray-200">
            {selectedConversationId && activeUser ? (
              <>
                <div className="p-4 border-b bg-white flex items-center rounded-t-2xl">
                  <img
                    src={activeUser.avatar || "https://placehold.co/40x40"}
                    alt="User"
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {activeUser.name}
                    </p>
                    <p className="text-xs text-[#229ED9]">User</p>
                  </div>
                </div>
                <div className="flex-grow p-4 overflow-y-auto">
                  {messages.map((msg) => {
                    const isFromPage = msg.isFromPage;
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${
                          isFromPage ? "justify-end" : "justify-start"
                        } mb-4`}
                      >
                        <div
                          className={`p-3 max-w-xs ${
                            isFromPage
                              ? "bg-[#229ED9] text-white rounded-2xl rounded-tr-none shadow-sm"
                              : "bg-white text-gray-800 rounded-2xl rounded-tl-none shadow-sm"
                          }`}
                        >
                          {msg.text || (msg.photos?.length && "Photo") || "..."}
                          <p
                            className={`text-[10px] mt-1 text-right ${
                              isFromPage ? "text-blue-100" : "text-gray-400"
                            }`}
                          >
                            {msg.timestamp}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* Input Placeholder */}
                <div className="p-3 border-t bg-white flex items-center space-x-3 rounded-b-2xl">
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                      />
                    </svg>
                  </button>
                  <input
                    type="text"
                    placeholder="Write a message..."
                    className="flex-grow bg-white px-4 py-2 text-sm focus:outline-none"
                  />
                  <button className="text-[#229ED9] hover:text-[#1c86b8] transition transform hover:scale-110">
                    <IoSend className="w-7 h-7" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500 bg-gray-50 rounded-2xl">
                Select a conversation to view
              </div>
            )}
          </div>
        </div>

        {/* Settings Section */}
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
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#229ED9]"></div>
                </label>
              </div>
              <div className="space-y-4">
                <label className="flex-grow text-gray-700 font-medium">
                  Description:
                </label>
                <textarea
                  rows={2}
                  className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                  // value={awayMessage}
                  // onChange={(e) => setAwayMessage(e.target.value)}
                  placeholder="Description..."
                ></textarea>
                <label className="flex-grow text-gray-700 font-medium">
                  Greeting Message:
                </label>
                <textarea
                  rows={2}
                  className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                  // value={greetingMessage}
                  // onChange={(e) => setGreetingMessage(e.target.value)}
                  placeholder="Greeting message..."
                ></textarea>
                <label className="flex-grow text-gray-700 font-medium">
                  Away Message:
                </label>
                <textarea
                  rows={2}
                  className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                  // value={awayMessage}
                  // onChange={(e) => setAwayMessage(e.target.value)}
                  placeholder="Away message..."
                ></textarea>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Quick Replies
                </h3>

                <div className="space-y-3 max-h-[120px] overflow-y-auto pr-2">
                  {questionAnswer.length > 0 ? (
                    questionAnswer.map((item, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <p className="font-semibold text-gray-700">
                          {item.question}
                        </p>
                        <p className="text-sm text-gray-600">{item.answer}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400">
                      No quick replies added yet
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Add Quick Reply
                </button>
              </div>
              {/* 2. Reply Cooldown (Time interval of message reply) */}

              <div className="flex items-center justify-between">
                {/* <label className="text-gray-700 font-medium">
                  Minimum Reply Cooldown:
                </label> */}
              </div>
            </div>
          </div>

          <div>
            <div className="mt-4 flex justify-end ">
              <button
                // onClick={saveAiSettings}
                className="bg-[#229ED9] hover:bg-[#1c86b8] text-white font-semibold py-2 px-6 rounded-lg shadow transition duration-200"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <AddTelegramQuickReplyModal
          onClose={() => setIsModalOpen(false)}
          onSave={(newReplies) => {
            setQuestionAnswer([...questionAnswer, ...newReplies]);
            setIsModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default TelegramInboxWorkspace;
