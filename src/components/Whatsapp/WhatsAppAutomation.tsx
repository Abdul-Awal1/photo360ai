"use client";
import React, { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
const WhatsappAutomation: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  const whatsappAccounts = [
    { id: "wa1", number: "+1 (555) 123-4567", status: "Connected" },
    { id: "wa2", number: "+44 20 7946 0958", status: "Not Connected" },
  ];
  const selectedAccount = whatsappAccounts.find(
    (a) => a.id === selectedAccountId
  );

  const allConversations = [
    {
      id: "wc1",
      accountId: "wa1",
      name: "Alice",
      lastMessage: "Great, thank you!",
      timestamp: "5m ago",
      unread: 0,
      avatar: "https://placehold.co/40x40/25D366/FFFFFF?text=A",
    },
    {
      id: "wc2",
      accountId: "wa1",
      name: "Bob",
      lastMessage: "Can you send the invoice?",
      timestamp: "25m ago",
      unread: 2,
      avatar: "https://placehold.co/40x40/3B82F6/FFFFFF?text=B",
    },
    {
      id: "wc3",
      accountId: "wa2",
      name: "Charlie",
      lastMessage: "Perfect, see you then.",
      timestamp: "2h ago",
      unread: 0,
      avatar: "https://placehold.co/40x40/F59E0B/FFFFFF?text=C",
    },
  ];

  const filteredConversations = allConversations.filter(
    (c) => c.accountId === selectedAccountId
  );
  const selectedConversation = allConversations.find(
    (c) => c.id === selectedConversationId
  );

  const [greetingMessage, setGreetingMessage] = useState(
    "Welcome to our brand! How can we help you today? 🤖"
  );
  const [awayMessage, setAwayMessage] = useState(
    "Thanks for your message! We're currently unavailable but will respond as soon as we return."
  );
  const quickReplies = [
    {
      id: "qr1",
      shortcut: "/hours",
      text: "Our business hours are Mon-Fri, 9 AM to 6 PM.",
    },
    {
      id: "qr2",
      shortcut: "/sale",
      text: "You can find all our current sales and promotions here: [link]",
    },
  ];

  useEffect(() => {
    if (selectedAccountId && filteredConversations.length > 0) {
      setSelectedConversationId(filteredConversations[0].id);
    } else {
      setSelectedConversationId(null);
    }
  }, [selectedAccountId]);
  //use this just the status change
  useEffect(() => {
    if (selectedAccountId) {
      const account = whatsappAccounts.find((a) => a.id === selectedAccountId);
      setIsConnected(account?.status === "Connected");
    } else {
      setIsConnected(false);
    }
  }, [selectedAccountId]);
  if (!selectedAccountId) {
    return (
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          WhatsApp Automation: Select an Account
        </h2>
        <div className="space-y-4">
          {whatsappAccounts.map((acc) => (
            <div
              key={acc.id}
              onClick={() => setSelectedAccountId(acc.id)}
              className="bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 cursor-pointer hover:shadow-lg hover:border-green-500 transition-all flex items-center justify-between"
            >
              <h4 className="text-lg font-bold text-gray-800">{acc.number}</h4>
              <p
                className={`font-semibold ${
                  acc.status === "Connected" ? "text-green-600" : "text-red-600"
                }`}
              >
                {acc.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* Step 1: Not Connected */}
      {!isConnected ? (
        // Not connected → show connect button
        <div className="flex flex-col items-center justify-center h-[500px]">
          <FaWhatsapp className="text-green-500 text-6xl mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Connect WhatsApp to Continue
          </h2>
          <button
            onClick={() => setIsConnected(true)}
            className="flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold rounded-lg shadow-md transition"
          >
            <FaWhatsapp className="mr-2" />
            Connect WhatsApp
          </button>
        </div>
      ) : !selectedAccountId ? (
        /* Step 2: Connected but no account selected */
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            WhatsApp Automation: Select an Account
          </h2>
          <div className="space-y-4">
            {whatsappAccounts.map((acc) => (
              <div
                key={acc.id}
                onClick={() => {
                  setSelectedAccountId(acc.id);
                  setIsConnected(acc.status === "Connected");
                }}
                className="bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 cursor-pointer hover:shadow-lg transition-all flex items-center justify-between"
              >
                <h4 className="text-lg font-bold text-gray-800">
                  {acc.number}
                </h4>
                <p
                  className={`font-semibold ${
                    acc.status === "Connected"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {acc.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Step 3: Full WhatsApp Automation UI */
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            WhatsApp Business Automation
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-12 xl:gap-6">
            {/* Conversations + Chat */}
            <div className="flex flex-row gap-6 xl:col-span-8 overflow-x-auto mb-5 xl:mb-0f">
              {/* Conversations */}
              <div className="w-1/3 min-w-[170px] bg-gray-50 p-2 rounded-lg border border-gray-200 flex flex-col h-[700px]">
                <div className="p-2 mb-2">
                  <button
                    onClick={() => setSelectedAccountId(null)}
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
                    Back to Accounts
                  </button>
                  <h3 className="text-lg font-bold text-gray-800 truncate">
                    {selectedAccount?.number}
                  </h3>
                </div>
                <div className="flex-grow overflow-y-auto">
                  {filteredConversations.map((convo) => (
                    <div
                      key={convo.id}
                      onClick={() => setSelectedConversationId(convo.id)}
                      className={`p-3 mb-1 rounded-lg cursor-pointer flex items-start space-x-3 ${
                        selectedConversationId === convo.id
                          ? "bg-green-100"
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
                            <span className="bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                              {convo.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat */}
              <div
                className="w-2/3 min-w-[300px] bg-white rounded-2xl shadow-lg flex flex-col h-[700px] bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')",
                }}
              >
                {selectedConversation ? (
                  <>
                    <div className="p-3 bg-gray-200 flex items-center rounded-t-2xl">
                      <img
                        src={selectedConversation.avatar}
                        alt="User"
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <p className="font-semibold">
                        {selectedConversation.name}
                      </p>
                    </div>
                    <div className="flex-grow p-4 overflow-y-auto">
                      <div className="flex justify-end mb-4">
                        <div className="bg-[#DCF8C6] text-gray-800 p-3 rounded-l-lg rounded-br-lg max-w-xs shadow-sm">
                          Hello!
                        </div>
                      </div>
                      <div className="flex justify-start mb-4">
                        <div className="bg-white text-gray-800 p-3 rounded-r-lg rounded-bl-lg max-w-xs shadow-sm">
                          {greetingMessage}
                        </div>
                      </div>
                      <div className="flex justify-end mb-4">
                        <div className="bg-[#DCF8C6] text-gray-800 p-3 rounded-l-lg rounded-br-lg max-w-xs shadow-sm">
                          /hours
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-white text-gray-800 p-3 rounded-r-lg rounded-bl-lg max-w-xs shadow-sm">
                          {quickReplies[0].text}
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-200 text-sm text-gray-400 rounded-b-2xl">
                      Type a message... (Preview only)
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500 bg-gray-200 bg-opacity-50 rounded-2xl">
                    Select a conversation
                  </div>
                )}
              </div>
            </div>

            {/* Settings */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Automation Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="greetingMessage"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Greeting Message:
                    </label>
                    <textarea
                      id="greetingMessage"
                      rows={2}
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={greetingMessage}
                      onChange={(e) => setGreetingMessage(e.target.value)}
                    ></textarea>
                  </div>
                  <div>
                    <label
                      htmlFor="awayMessage"
                      className="block text-gray-700 text-sm font-bold mb-2"
                    >
                      Away Message (Out of hours):
                    </label>
                    <textarea
                      id="awayMessage"
                      rows={2}
                      className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                      value={awayMessage}
                      onChange={(e) => setAwayMessage(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">
                  Quick Replies
                </h3>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                  {quickReplies.map((reply) => (
                    <div
                      key={reply.id}
                      className="bg-gray-50 p-3 rounded-lg border"
                    >
                      <p className="text-sm font-semibold text-gray-800">
                        {reply.shortcut}
                      </p>
                      <p className="text-sm text-gray-600">{reply.text}</p>
                    </div>
                  ))}
                </div>
                <button
                  // onClick={() => alert("Adding new quick reply...")}
                  className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Add Quick Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default WhatsappAutomation;
