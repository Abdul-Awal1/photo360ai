"use client";
import React, { useState, useEffect } from "react";
import { FaFacebook } from "react-icons/fa";

const InboxAutomation: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isConnected, setIsConnected] = useState(false); // <-- connection state
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Mock pages
  const [pages] = useState([
    {
      id: "page1",
      name: "My Brand - Official",
      platform: "Facebook",
      status: "Active",
      aiEnabled: true,
      negativeDetection: true,
      lastSync: "Just now",
    },
    {
      id: "page2",
      name: "Product Showcase",
      platform: "Facebook",
      status: "Active",
      aiEnabled: false,
      negativeDetection: true,
      lastSync: "1 hour ago",
    },
    {
      id: "insta1",
      name: "@MyBrand",
      platform: "Instagram",
      status: "Active",
      aiEnabled: true,
      negativeDetection: true,
      lastSync: "5 minutes ago",
    },
  ]);

  const inboxPages = pages.filter(
    (p) => p.platform === "Facebook" || p.platform === "Instagram"
  );
  const selectedPage = pages.find((p) => p.id === selectedPageId);

  const allConversations = [
    {
      id: "c1",
      pageId: "page1",
      name: "John Doe",
      lastMessage: "I have a complex issue...",
      timestamp: "10m ago",
      unread: 1,
      avatar: "https://placehold.co/40x40/E2E8F0/4A5568?text=JD",
    },
    {
      id: "c2",
      pageId: "page1",
      name: "Jane Smith",
      lastMessage: "Thanks for the help!",
      timestamp: "1h ago",
      unread: 0,
      avatar: "https://placehold.co/40x40/FBBF24/4A5568?text=JS",
    },
    {
      id: "c3",
      pageId: "page2",
      name: "Peter Jones",
      lastMessage: "Is this item in stock?",
      timestamp: "3h ago",
      unread: 0,
      avatar: "https://placehold.co/40x40/34D399/4A5568?text=PJ",
    },
    {
      id: "c4",
      pageId: "insta1",
      name: "samantha_creative",
      lastMessage: "Love your new post! 😍",
      timestamp: "5m ago",
      unread: 2,
      avatar: "https://placehold.co/40x40/F472B6/4A5568?text=SC",
    },
  ];
  const [aiSettings, setAiSettings] = useState({
    globalAutoReply: true,
    defaultReplyTone: "Friendly",
    multilingualSupport: true,
    spamSensitivity: "Medium",
    ignoreKeywords: "spam, irrelevant",
    sentimentThreshold: -0.5,
    replyCooldown: "15 min",
    notificationEmails: "admin@example.com",
    notificationFrequency: "Instant",
    minFlaggingThreshold: -0.7,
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
      answer:
        "Yes, we occasionally offer discounts. Please check our page for promotions!",
    },
  ]);
  const filteredConversations = allConversations.filter(
    (c) => c.pageId === selectedPageId
  );
  const selectedConversation = allConversations.find(
    (c) => c.id === selectedConversationId
  );

  useEffect(() => {
    if (selectedPageId && filteredConversations.length > 0) {
      setSelectedConversationId(filteredConversations[0].id);
    } else {
      setSelectedConversationId(null);
    }
  }, [selectedPageId]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/*  If not connected */}
      {!isConnected && (
        <div className="flex flex-col items-center justify-center h-[500px] text-center">
          <FaFacebook className="text-blue-600 text-6xl mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Connect Your Facebook Page First
          </h2>
          <p className="text-gray-600 mb-6">
            To use Inbox Automation, please connect your Facebook page first.
          </p>
          <button
            onClick={() => setIsConnected(true)} // later: replace with real FB API
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition"
          >
            <FaFacebook className="text-xl" />
            Connect with Facebook
          </button>
        </div>
      )}

      {/*  If connected but no page selected */}
      {isConnected && !selectedPageId && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Inbox Automation: Select a Page
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inboxPages.map((page) => (
              <div
                key={page.id}
                onClick={() => setSelectedPageId(page.id)}
                className="bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 cursor-pointer hover:shadow-lg hover:border-indigo-500 transition-all"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-2">
                  {page.name}
                </h4>
                <p className="text-sm text-gray-500">{page.platform}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/*  If connected + page selected → your full design */}
      {isConnected && selectedPageId && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Inbox Message Automation
          </h2>

          <div className="flex flex-col xl:grid xl:grid-cols-12 gap-6">
            {/* Conversations + Chat */}
            <div className="flex flex-row lg:col-span-8 gap-6">
              {/* Conversations */}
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
                  {filteredConversations.map((convo) => (
                    <div
                      key={convo.id}
                      onClick={() => setSelectedConversationId(convo.id)}
                      className={`p-3 mb-1 rounded-lg cursor-pointer flex items-start space-x-3 ${
                        selectedConversationId === convo.id
                          ? "bg-indigo-100"
                          : "hover:bg-gray-200"
                      }`}
                    >
                      <img
                        src={convo.avatar}
                        alt={convo.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-grow overflow-hidden">
                        <div className="flex justify-between items-center">
                          <p className="font-semibold text-sm truncate">
                            {convo.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {convo.timestamp}
                          </p>
                        </div>
                        <div className="flex justify-between items-start">
                          <p className="text-xs text-gray-600 truncate">
                            {convo.lastMessage}
                          </p>
                          {convo.unread > 0 && (
                            <span className="bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                              {convo.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Window */}
              <div className="w-2/3 bg-white rounded-2xl shadow-lg flex flex-col h-[700px]">
                {selectedConversation ? (
                  <>
                    <div className="p-4 border-b flex items-center">
                      <img
                        src={selectedConversation.avatar}
                        alt="User"
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <p className="font-semibold">
                          {selectedConversation.name}
                        </p>
                        <p className="text-xs text-gray-500">Active now</p>
                      </div>
                    </div>
                    <div className="flex-grow p-4 overflow-y-auto">
                      <div className="flex justify-start mb-4">
                        <div className="bg-gray-200 text-gray-800 p-3 rounded-r-lg rounded-bl-lg max-w-xs">
                          Hi, what are your store hours?
                        </div>
                      </div>
                      <div className="flex justify-end mb-4">
                        <div className="bg-blue-500 text-white p-3 rounded-l-lg rounded-br-lg max-w-xs">
                          (AI Reply) Our store hours are Mon-Fri, 9 AM - 6 PM.
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-gray-200 text-gray-800 p-3 rounded-r-lg rounded-bl-lg max-w-xs">
                          Thanks! Do you offer discounts?
                        </div>
                      </div>
                      <div className="flex justify-end mb-4">
                        <div className="bg-blue-500 text-white p-3 rounded-l-lg rounded-br-lg max-w-xs">
                          (AI Reply) Yes, we occasionally offer discounts.
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-gray-200 text-gray-800 p-3 rounded-r-lg rounded-bl-lg max-w-xs">
                          {selectedConversation.lastMessage}
                        </div>
                      </div>
                      <div className="flex justify-end mb-4">
                        <div className="bg-blue-500 text-white p-3 rounded-l-lg rounded-br-lg max-w-xs">
                          (AI Escalation) Our team will get back to you shortly.
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border-t text-sm text-gray-400">
                      Message input... (Preview only)
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    Select a conversation to view
                  </div>
                )}
              </div>
            </div>

            {/* Settings (unchanged) */}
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
    </div>
  );
};

export default InboxAutomation;
