"use client";
import React, { useState, useEffect } from "react";
import { FaInstagram } from "react-icons/fa";

const InstagramInboxAutomation: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isConnected, setIsConnected] = useState(false); // connection state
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
      id: "insta1",
      name: "@MyBrand",
      platform: "Instagram",
      status: "Active",
      aiEnabled: true,
      negativeDetection: true,
      lastSync: "5 minutes ago",
    },
    {
      id: "insta2",
      name: "@ProductShowcase",
      platform: "Instagram",
      status: "Active",
      aiEnabled: false,
      negativeDetection: true,
      lastSync: "1 hour ago",
    },
  ]);
  const [aiSettings, setAiSettings] = useState({
    replyCooldownValue: 5,
    replyCooldownUnit: "minutes",
    maxAiReplies: 5,
    humanEscalationKeywordsEnabled: true,
    humanEscalationKeywords: "urgent, help, manager, complaint",
    escalationTrigger: "AI cannot answer",
    escalationMessage: "Our team will get back to you shortly.",
  });
  const inboxPages = pages.filter((p) => p.platform === "Instagram");
  const selectedPage = pages.find((p) => p.id === selectedPageId);

  const allConversations = [
    {
      id: "c1",
      pageId: "insta1",
      name: "samantha_creative",
      lastMessage: "Love your new post! 😍",
      timestamp: "5m ago",
      unread: 2,
      avatar: "https://placehold.co/40x40/F472B6/4A5568?text=SC",
    },
    {
      id: "c2",
      pageId: "insta1",
      name: "John Doe",
      lastMessage: "How much is this product?",
      timestamp: "15m ago",
      unread: 1,
      avatar: "https://placehold.co/40x40/E2E8F0/4A5568?text=JD",
    },
    {
      id: "c3",
      pageId: "insta2",
      name: "Jane Smith",
      lastMessage: "Thanks for the reply! 🙌",
      timestamp: "1h ago",
      unread: 0,
      avatar: "https://placehold.co/40x40/FBBF24/4A5568?text=JS",
    },
  ];

  // const [aiSettings, setAiSettings] = useState({
  //   inboxAutoReply: true,
  //   escalationTrigger: "AI cannot answer",
  //   escalationMessage: "Our team will get back to you shortly.",
  // });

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
        "Yes, we occasionally offer discounts. Please check our Instagram page for promotions!",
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
      {/* If not connected */}
      {!isConnected && (
        <div className="flex flex-col items-center justify-center h-[500px] text-center">
          <div className="mb-6 w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white text-5xl shadow-lg">
            <FaInstagram />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Connect Your Instagram Account First
          </h2>
          <p className="text-gray-600 mb-6 max-w-xs">
            To use Inbox Automation, please connect your Instagram account.
          </p>
          <button
            onClick={() => setIsConnected(true)} // later: replace with real IG API
            className="flex items-center justify-center px-6 py-3 bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-90 text-white text-lg font-semibold rounded-lg shadow-md transition"
          >
            <FaInstagram className="text-xl mr-2" />
            Connect with Instagram
          </button>
        </div>
      )}

      {/* If connected but no page selected */}
      {isConnected && !selectedPageId && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Instagram Inbox Automation: Select an Account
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

      {/* If connected + page selected */}
      {isConnected && selectedPageId && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Instagram Inbox Message Automation
          </h2>

          <div className="flex flex-col xl:grid xl:grid-cols-12 xl:gap-6">
            {/* Conversations + Chat */}
            <div className="flex flex-row lg:col-span-8 gap-6 mb-5 xl:mb-0 ">
              {/* Conversations */}
              <div className="w-1/3 bg-gray-50 p-2 rounded-lg border border-gray-200 flex flex-col h-[870px]">
                <div className="p-2 mb-2">
                  <button
                    onClick={() => setSelectedPageId(null)}
                    className="flex items-center text-sm text-indigo-600 hover:text-indigo-800 font-semibold mb-6"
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
                    Back to Accounts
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
              <div className="w-2/3 bg-white rounded-2xl shadow-lg flex flex-col h-[870px]">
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
                          Hi, do you offer product discounts?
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

            {/* Settings */}
            {/* <div className="lg:col-span-4 space-y-8">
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
            </div> */}
            {/* Settings Column */}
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
                      htmlFor="inboxAutoReply"
                      className="flex-grow text-gray-700 font-medium"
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

                  {/* 2. Reply Cooldown (Time interval of message reply) */}
                  <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                      Minimum Reply Cooldown:
                    </label>
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        min="0"
                        className="shadow border rounded-lg w-2/3 py-2 px-3 text-gray-700"
                        value={aiSettings.replyCooldownValue}
                        onChange={(e) =>
                          setAiSettings({
                            ...aiSettings,
                            replyCooldownValue: Math.max(
                              0,
                              parseInt(e.target.value, 10)
                            ),
                          })
                        }
                      />
                      <select
                        className="shadow border rounded-lg w-1/3 py-2 px-3 text-gray-700"
                        value={aiSettings.replyCooldownUnit}
                        onChange={(e) =>
                          setAiSettings({
                            ...aiSettings,
                            replyCooldownUnit: e.target.value,
                          })
                        }
                      >
                        <option>seconds</option>
                        <option>minutes</option>
                        <option>hours</option>
                      </select>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      AI will wait this long before sending a second reply.
                    </p>
                  </div>

                  {/* 3. Total AI message reply count */}
                  <div>
                    <label
                      htmlFor="maxAiReplies"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Max AI Replies per Conversation:
                    </label>
                    <input
                      id="maxAiReplies"
                      type="number"
                      min="1"
                      max="20"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings.maxAiReplies}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,
                          maxAiReplies: Math.max(
                            1,
                            parseInt(e.target.value, 10)
                          ),
                        })
                      }
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Set a limit on consecutive AI replies before handover.
                    </p>
                  </div>
                </div>
              </div>

              {/* 4, 5, 6. Human Escalation Settings */}
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Human Escalation
                </h3>
                <div className="p-4 bg-gray-50 rounded-lg border space-y-4">
                  {/* 4. Escalation Trigger */}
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
                      <option>Max replies reached</option>
                      <option>User explicitly requests human</option>
                    </select>
                  </div>

                  {/* 6. Keyword Detection Toggle and Input */}
                  <div>
                    <div className="flex items-center mb-2">
                      <label
                        htmlFor="humanEscalationKeywordsEnabled"
                        className="flex-grow text-gray-700 font-medium"
                      >
                        Enable Keyword Detection:
                      </label>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          id="humanEscalationKeywordsEnabled"
                          className="sr-only peer"
                          checked={aiSettings.humanEscalationKeywordsEnabled}
                          onChange={(e) =>
                            setAiSettings({
                              ...aiSettings,
                              humanEscalationKeywordsEnabled: e.target.checked,
                            })
                          }
                        />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <label
                      htmlFor="humanEscalationKeywords"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Escalation Keywords (comma-separated):
                    </label>
                    <textarea
                      id="humanEscalationKeywords"
                      rows="2"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings.humanEscalationKeywords}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,
                          humanEscalationKeywords: e.target.value,
                        })
                      }
                      disabled={!aiSettings.humanEscalationKeywordsEnabled}
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-1">
                      Messages containing these words trigger a human handover
                      and notification.
                    </p>
                  </div>

                  {/* 5. Closing Message (Fallback) */}
                  <div>
                    <label
                      htmlFor="escalationMessage"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      AI Closing Message (when escalating/failing to answer):
                    </label>
                    <textarea
                      id="escalationMessage"
                      rows="2"
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={aiSettings.escalationMessage}
                      onChange={(e) =>
                        setAiSettings({
                          ...aiSettings,
                          escalationMessage: e.target.value,
                        })
                      }
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-1">
                      This message is sent to the user when the conversation is
                      handed over to a human agent.
                    </p>
                  </div>
                  <div className="flex justify-end ">
                    <button
                      onClick={() => {
                        console.log("AI Settings Saved ✅", aiSettings);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow transition duration-200"
                    >
                      Save
                    </button>
                  </div>
                </div>
                .
              </div>

              {/* Knowledge Base */}
              {/* <div>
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
                  onClick={() => alert("Adding new FAQ...")}
                  className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Add New FAQ
                </button>
              </div> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstagramInboxAutomation;
