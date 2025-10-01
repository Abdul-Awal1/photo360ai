"use client";
import React, { useState, useEffect } from "react";
import { FaFacebook } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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
  // --- REAL DATA STATES (from PagesManagement) ---
  // const [pages, setPages] = useState<Page[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPageSubscribed, setIsPageSubscribed] = useState(false); // Used to trigger a data refetch
  const [connectingPageId, setConnectingPageId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConversations, setSelectedConversations] = useState<any[]>([]);
  const [avatar, setAvatar] = useState<string | Blob>(String);
  const [name, setName] = useState<string | null>(null);

  const [loadingConversations, setLoadingConversations] = useState(false);
  // --- EXISTING UI STATES ---
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  // --- MOCK DATA FOR CONVERSATIONS & SETTINGS (can be replaced with real data later) ---
  const [aiSettings, setAiSettings] = useState({
    inboxAutoReply: true,
    escalationTrigger: "AI cannot answer",
    escalationMessage: "Our team will get back to you shortly.",
  });
  const [faqs, setFaqs] = useState([
    {
      id: "faq1",
      question: "What are your hours?",
      answer: "Our store hours are Mon-Fri, 9 AM - 6 PM.",
    },
    {
      id: "faq2",
      question: "Do you offer discounts?",
      answer: "Yes, we occasionally offer discounts.",
    },
  ]);
  // const allConversations = [
  //   {
  //     id: "c1",
  //     pageId: pages.length > 0 ? pages[0].pageId : "page1",
  //     name: "John Doe",
  //     lastMessage: "I have a complex issue...",
  //     timestamp: "10m ago",
  //     unread: 1,
  //     avatar: "https://placehold.co/40x40/E2E8F0/4A5568?text=JD",
  //   },
  //   {
  //     id: "c2",
  //     pageId: pages.length > 0 ? pages[0].pageId : "page1",
  //     name: "Jane Smith",
  //     lastMessage: "Thanks for the help!",
  //     timestamp: "1h ago",
  //     unread: 0,
  //     avatar: "https://placehold.co/40x40/FBBF24/4A5568?text=JS",
  //   },
  // ];
  const fetchConversationsUserList = async () => {
    if (!selectedPageId) return;
    setLoadingConversations(true);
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
      } else {
        toast.error(data.message || "Failed to load conversations.");
      }
    } catch (err) {
      toast.error("Error fetching conversations.");
    } finally {
      setLoadingConversations(false);
    }
  };

  const fetchConversationsByUser = async (userId) => {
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
  useEffect(() => {
    fetchConversationsUserList();
  }, [selectedPageId]);
  // --- DATA FETCHING ---
  useEffect(() => {
    // fetchPages();
    setIsLoading(false);
  }, []);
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
  // --- API HANDLERS (from PagesManagement) ---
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

  // This function would ideally trigger the OAuth flow
  const handleFBLogin = () => {
    // In a real app, this would redirect to your backend's Facebook auth route
    // which then redirects to Facebook's login dialog.
    toast.info("Redirecting to Facebook for authentication...");
    // For demonstration, we can't perform the full OAuth flow here.
    // window.location.href = '/api/auth/facebook';
  };

  // --- DERIVED STATE & VALUES ---
  const selectedPage = pages.find((p) => p.pageId === selectedPageId);
  // const filteredConversations = conversations.filter(
  //   (c) => c.pageId === selectedPageId // ✅ already matches backend filter
  // );
  // const selectedConversation = conversations.find(
  //   (c) => c.senderId === selectedConversationId
  // );

  // useEffect(() => {
  //   if (selectedPageId && filteredConversations.length > 0) {
  //     setSelectedConversationId(filteredConversations[0].id);
  //   } else {
  //     setSelectedConversationId(null);
  //   }
  // }, [selectedPageId]);

  // --- RENDER LOGIC ---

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
                        : "opacity-70"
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
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click when clicking the button
                        page.isConnected
                          ? handleClickDisconnectPage(page)
                          : handleClickConnectPage(page);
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
                      </div>

                      <div className="p-4 border-t text-sm text-gray-400">
                        Message input... (Preview only)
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
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Overall Settings
                </h3>
                <div className="flex items-center mb-4 p-3 bg-gray-50 rounded-lg">
                  <label
                    htmlFor="inboxAutoReply"
                    className="flex-grow text-gray-700"
                  >
                    Enable Inbox Auto-Reply:
                  </label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      id="inboxAutoReply"
                      className="sr-only peer"
                      checked={aiSettings.inboxAutoReply}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,
                          inboxAutoReply: e.target.checked,
                        })
                      }
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Knowledge Base (FAQs)
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Add FAQs to train the AI to answer common questions.
                </p>
                <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                  {faqs.map((faq) => (
                    <div
                      key={faq.id}
                      className="bg-gray-50 p-3 rounded-lg border"
                    >
                      <p className="text-sm font-semibold text-gray-800">
                        Q: {faq.question}
                      </p>
                      <p className="text-sm text-gray-600">A: {faq.answer}</p>
                    </div>
                  ))}
                </div>
                <button
                  // onClick={() => alert("Adding new FAQ...")}
                  className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Add New FAQ
                </button>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Human Escalation
                </h3>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="escalationTrigger"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Escalation Trigger:
                    </label>
                    <select
                      id="escalationTrigger"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings.escalationTrigger}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,
                          escalationTrigger: e.target.value,
                        })
                      }
                    >
                      <option>Keywords detected</option>
                      <option>AI cannot answer</option>
                      <option>User explicitly requests human</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="escalationMessage"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Escalation Message to User:
                    </label>
                    <textarea
                      id="escalationMessage"
                      rows={2}
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings.escalationMessage}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,
                          escalationMessage: e.target.value,
                        })
                      }
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
