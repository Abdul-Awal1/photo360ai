"use client";

import React, { useState, useEffect } from "react";

import { FaWhatsapp } from "react-icons/fa";
import AddQuickReplyModal from "../Dashboard/Common/AddQuickReplyModal";
import { toast } from "react-toastify";
import WhatsAppChatSkeleton from "../Dashboard/Loader/WhatsAppChatSkeleton";
import Image from "next/image";
import WhatsAppTemplateManager from "./WhatsAppTemplateManager";

interface WhatsAppChatViewProps {
  account: {} | undefined;
  onBack: () => void;
}

const WhatsAppChatView: React.FC<WhatsAppChatViewProps> = ({
  account,
  onBack,
}) => {
  const [selectedConversationId, setSelectedConversationId] = useState(-1);
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [selectedConversations, setSelectedConversations] = useState({});
  const [conversations, setConversations] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("");
  const [isConnected, setIsConnected] = useState(
    account?.status === "connected"
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  // const [greetingMessage, setGreetingMessage] = useState(
  // 	"Welcome to our brand! How can we help you today?"
  // );

  // const [awayMessage, setAwayMessage] = useState(
  // 	"Thanks for your message! We're currently unavailable but will respond as soon as we return."
  // );

  const [quickReplies, setQuickReplies] = useState([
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

    { id: "qr3", shortcut: "/pp", text: "You can see the price here [link]" },
  ]);
  const [greetingMessage, setGreetingMessage] = useState("");
  const [awayMessage, setAwayMessage] = useState("");
  const [questionAnswer, setQuestionAnswer] = useState([
    { question: "", answer: "" },
  ]);
  // const allConversations = [
  // 	{
  // 		id: "wc1",

  // 		accountId: "wa1",

  // 		name: "Alice",

  // 		lastMessage: "Great, thank you!",

  // 		timestamp: "5m ago",

  // 		unread: 0,

  // 		avatar: "https://placehold.co/40x40/25D366/FFFFFF?text=A",
  // 	},

  // 	{
  // 		id: "wc2",

  // 		accountId: "wa1",

  // 		name: "Bob",

  // 		lastMessage: "Can you send the invoice?",

  // 		timestamp: "25m ago",

  // 		unread: 2,

  // 		avatar: "https://placehold.co/40x40/3B82F6/FFFFFF?text=B",
  // 	},

  // 	{
  // 		id: "wc3",

  // 		accountId: "wa2",

  // 		name: "Charlie",

  // 		lastMessage: "Perfect, see you then.",

  // 		timestamp: "2h ago",

  // 		unread: 0,

  // 		avatar: "https://placehold.co/40x40/F59E0B/FFFFFF?text=C",
  // 	},
  // ];

  // const filteredConversations = allConversations.filter(
  // 	(c) => c.accountId === account?.id
  // );

  // const selectedConversation = allConversations.find(
  // 	(c) => c.id === selectedConversationId
  // );

  useEffect(() => {
    setIsConnected(account?.status === "connected");
    setGreetingMessage(account?.greetingMessage || "");
    setAwayMessage(account?.awayMessage || "");
    setQuestionAnswer(account?.question_answer || []);
    // Reset selected conversation when account changes
    setSelectedConversationId(-1);
    setSelectedConversations({});
    // Fetch conversations for selected number
    fetchWhatsAppConversations();
  }, [account]);

  // Fetch conversations for selected number
  const fetchWhatsAppConversations = async () => {
    if (!account?.phoneNumberId) return;
    setLoadingConversations(true);
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER +
          `/api/v1/whatsapp/get-conversations-by-phoneNumberId/${account.phoneNumberId}`,
        { method: "GET", credentials: "include" }
      );
      const data = await res.json();
      console.log(data);

      if (res.ok) {
        setConversations(data.conversations || []);
        setLoading(false);
      } else {
        toast.error(data.message || "Failed to load conversations.");
        setLoading(false);
      }
    } catch (err) {
      toast.error("Error fetching WhatsApp conversations.");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();

    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();

    if (isToday) {
      return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hour12: true,
      });
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    const payload = {
      greetingMessage,
      awayMessage,
      question_answer: questionAnswer,
    };
    console.log("🚀 Payload:", payload);

    const updated = await updateWhatsAppNumberSettings(
      account?.phoneNumberId,
      payload
    );
    if (updated) {
      console.log("✅ Updated Settings:", updated);
    }

    setLoading(false);
  };

  const updateWhatsAppNumberSettings = async (
    phoneNumberId: any,
    payload: {
      greetingMessage: string;
      awayMessage: string;
      question_answer: { question: string; answer: string }[];
    }
  ) => {
    if (!phoneNumberId) {
      toast.error("phoneNumberId missing");
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/update-settings/${phoneNumberId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success("Settings updated successfully!");
        setLoading(false);
        return data.data; // return updated WhatsApp number object
      } else {
        toast.error(data.message || "Failed to update settings.");
        setLoading(false);
        return null;
      }
    } catch (error) {
      console.error("Error updating WhatsApp number:", error);
      toast.error("Error updating WhatsApp number.");
      setLoading(false);
      return null;
    }
  };

  const handleConversationSelect = (convo, index) => {
    setSelectedConversationId(index);
    setSelectedConversations(convo);
    console.log("convo---------------------", convo.messages[4].mediaUrl);
    console.log("convo---------------------", convo.messages[4].text);
  };

  // useEffect(() => {
  // 	if (filteredConversations.length > 0 && !selectedConversationId) {
  // 		setSelectedConversationId(filteredConversations[0].id);
  // 	}
  // }, [filteredConversations, selectedConversationId]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {!isConnected ? (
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
      ) : (
        <>
          {isLoading ? (
            <>
              <WhatsAppChatSkeleton />
            </>
          ) : (
            <>
              {" "}
              <div>
                <div className="p-2 mb-4">
                  <button
                    onClick={onBack}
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
                      />
                    </svg>
                    Back to Accounts
                  </button>

                  <h3 className="text-lg font-bold text-gray-800">
                    {account?.displayPhoneNumber}
                  </h3>
                </div>
                {/* START Tab Navigation */}
                <div className="border-b border-gray-200 mb-6">
                  <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button
                      onClick={() => setActiveTab("template")}
                      className={`${
                        activeTab === "template"
                          ? "border-red-500 text-red-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                      WhatsApp Templates
                      {/* ({templateCount}) */}
                    </button>
                    <button
                      onClick={() => setActiveTab("chat")}
                      className={`${
                        activeTab === "chat"
                          ? "border-indigo-500 text-indigo-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                      WhatsApp Chat ({conversations.length})
                    </button>
                  </nav>
                </div>
                {/* END Tab Navigation */}
                {activeTab === "chat" ? (
                  <>
                    <div className="grid grid-cols-1 xl:grid-cols-12 xl:gap-6">
                      {/* Conversations + Chat */}

                      <div className="flex flex-row gap-6 xl:col-span-8 overflow-x-auto mb-5 xl:mb-0">
                        {/* Conversations */}

                        <div className="w-1/3 min-w-[170px] bg-gray-50 p-2 rounded-lg border border-gray-200 flex flex-col h-[700px]">
                          <div className="flex-grow overflow-y-auto">
                            {conversations.length === 0 ? (
                              <div className="flex items-center justify-center h-full text-gray-500 text-sm text-center px-4">
                                No chat has appeared for this number.
                              </div>
                            ) : (
                              conversations.map((convo, index) => (
                                <div
                                  key={index}
                                  onClick={() => {
                                    handleConversationSelect(convo, index);
                                  }}
                                  className={`p-3 mb-1 rounded-lg cursor-pointer flex items-start space-x-3 ${
                                    selectedConversationId === index
                                      ? "bg-green-100"
                                      : "hover:bg-gray-200"
                                  }`}
                                >
                                  <img
                                    src={
                                      convo?.avatar
                                        ? convo?.avatar
                                        : "https://placehold.co/40x40/25D366/FFFFFF?text=User"
                                    }
                                    alt="User"
                                    className="w-10 h-10 rounded-full"
                                  />

                                  <div className="flex-grow overflow-hidden">
                                    <div className="flex justify-between items-center">
                                      <p className="font-semibold text-sm truncate">
                                        {convo?.senderName}
                                      </p>

                                      <p className="text-xs text-gray-500">
                                        {formatTime(convo?.lastMessageTime)}
                                      </p>
                                    </div>

                                    <p className="text-xs text-gray-600 truncate">
                                      {convo?.lastMessage}
                                    </p>
                                  </div>
                                </div>
                              ))
                            )}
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
                          {selectedConversations ? (
                            <>
                              <div className="p-3 bg-gray-200 flex items-center rounded-t-2xl">
                                <img
                                  src={
                                    selectedConversations?.avatar
                                      ? selectedConversations?.avatar
                                      : "https://placehold.co/40x40/25D366/FFFFFF?text=User"
                                  }
                                  alt="User"
                                  className="w-10 h-10 rounded-full mr-3"
                                />

                                <p className="font-semibold">
                                  {selectedConversations?.senderName ===
                                  selectedConversations?.senderPhone ? (
                                    selectedConversations?.senderPhone
                                  ) : (
                                    <>
                                      {selectedConversations?.senderName && (
                                        <span>
                                          {" "}
                                          ({selectedConversations?.senderName})
                                        </span>
                                      )}
                                      {selectedConversations?.senderPhone && (
                                        <span className="text-gray-500">
                                          {" "}
                                          ({selectedConversations?.senderPhone})
                                        </span>
                                      )}
                                    </>
                                  )}
                                </p>
                              </div>

                              <div className="flex-grow p-4 overflow-y-auto">
                                {selectedConversations?.messages?.length > 0 &&
                                  selectedConversations?.messages?.map(
                                    (message) => (
                                      <div
                                        key={message.id}
                                        className={`flex mb-4 ${
                                          message.isReply === false
                                            ? "justify-start"
                                            : "justify-end"
                                        }`}
                                      >
                                        <div
                                          className={`${
                                            message.isReply === false
                                              ? "bg-white text-gray-800 rounded-r-lg rounded-bl-lg"
                                              : "bg-[#DCF8C6] text-gray-800 rounded-l-lg rounded-br-lg"
                                          } p-3 max-w-xs shadow-sm`}
                                        >
                                          {/* {message.text} */}
                                          {message.text !== "null" &&
                                          message.text !== null ? (
                                            message.text
                                          ) : message?.mediaUrl ? (
                                            <>
                                              {message?.messageType ===
                                              "image" ? (
                                                <div className="flex justify-center">
                                                  {/* <img
																								src={message?.mediaUrl}
																								alt="sent media"
																								className="rounded-md max-w-xs"
																							/> */}
                                                  <Image
                                                    src={`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/uploads/${message?.mediaUrl}`}
                                                    className="w-full h-64 object-cover rounded-lg mb-6"
                                                    width={800}
                                                    height={800}
                                                    alt="image"
                                                  />
                                                </div>
                                              ) : message?.messageType ===
                                                "video" ? (
                                                <>
                                                  <video
                                                    controls
                                                    className="rounded-md max-w-xs"
                                                  >
                                                    <source
                                                      src={`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/uploads/${message?.mediaUrl}`}
                                                      type="video/mp4"
                                                    />
                                                    Your browser does not
                                                    support the video tag.
                                                  </video>
                                                </>
                                              ) : message?.messageType ===
                                                "document" ? (
                                                <>
                                                  <a
                                                    href={`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/uploads/${message?.mediaUrl}`}
                                                    className="text-blue-600 hover:underline"
                                                    download
                                                  >
                                                    Download Document
                                                  </a>
                                                </>
                                              ) : message?.messageType ===
                                                "audio" ? (
                                                <>
                                                  <audio
                                                    controls
                                                    className="mt-2"
                                                  >
                                                    <source
                                                      src={`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/uploads/${message?.mediaUrl}`}
                                                      type="audio/mpeg"
                                                    />
                                                    Your browser does not
                                                    support the audio element.
                                                  </audio>
                                                </>
                                              ) : (
                                                ""
                                              )}
                                            </>
                                          ) : (
                                            "(No content)"
                                          )}
                                        </div>
                                      </div>
                                    )
                                  )}
                                {/* <div className="flex justify-end mb-4">
												<div className="bg-[#DCF8C6] text-gray-800 p-3 rounded-l-lg rounded-br-lg max-w-xs shadow-sm">
													Hello!
												</div>
											</div>

											<div className="flex justify-start mb-4">
												<div className="bg-white text-gray-800 p-3 rounded-r-lg rounded-bl-lg max-w-xs shadow-sm">
													{greetingMessage}
												</div>
											</div> */}
                              </div>

                              {/* WhatsApp-style message input area */}
                              <div className="p-3 bg-gray-100 border-t rounded-b-2xl flex items-center space-x-3">
                                {/* Emoji icon */}
                                {/* <button className="text-gray-500 hover:text-gray-700">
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
                                </button> */}

                                {/* Attachment icon */}
                                {/* <button className="text-gray-500 hover:text-gray-700">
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
                                      d="M21.44 11.05l-8.9 8.9a5.25 5.25 0 11-7.43-7.43l8.9-8.9a3.75 3.75 0 115.3 5.3l-8.9 8.9a2.25 2.25 0 11-3.18-3.18l7.65-7.65"
                                    />
                                  </svg>
                                </button> */}

                                {/* Message input box */}
                                <input
                                  type="text"
                                  placeholder="Type a message"
                                  className="flex-grow bg-white rounded-full px-4 py-2 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                                />

                                {/* Mic icon */}
                                {/* <button className="text-gray-500 hover:text-gray-700">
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
                                      d="M12 18.75v2.25m0 0a6 6 0 01-6-6H4.5a7.5 7.5 0 0015 0H18a6 6 0 01-6 6zm0-15a3 3 0 013 3v4.5a3 3 0 01-6 0V6a3 3 0 013-3z"
                                    />
                                  </svg>
                                </button> */}

                                {/* Send icon */}
                                <button className="text-green-600 hover:text-green-700">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    className="w-6 h-6"
                                  >
                                    <path d="M2.01 21l20.99-9L2.01 3 2 10l15 2-15 2z" />
                                  </svg>
                                </button>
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
                            <textarea
                              rows={2}
                              className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                              value={greetingMessage}
                              onChange={(e) =>
                                setGreetingMessage(e.target.value)
                              }
                              placeholder="Greeting message..."
                            ></textarea>

                            <textarea
                              rows={2}
                              className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                              value={awayMessage}
                              onChange={(e) => setAwayMessage(e.target.value)}
                              placeholder="Away message..."
                            ></textarea>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-gray-700 mb-4">
                            Quick Replies
                          </h3>

                          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                            {questionAnswer.map((item) => (
                              <div
                                key={item?._id}
                                className="p-3 border rounded-lg"
                              >
                                <p className="font-semibold text-gray-700">
                                  {item.question}
                                </p>

                                <p>{item.answer}</p>
                              </div>
                            ))}
                          </div>

                          <button
                            onClick={() => setIsModalOpen(true)}
                            className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                          >
                            Add Quick Reply
                          </button>
                        </div>

                        <div
                          className="flex justify-end"
                          onClick={handleSubmit}
                        >
                          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow transition duration-200">
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <WhatsAppTemplateManager
                      connected={isConnected}
                      setConnected={setIsConnected}
                      conversations={conversations}
                      phoneNumberId={account?.phoneNumberId}
                      //   templateCount={templateCount}
                      //   updateTemplateCount={updateTemplateCount}
                    />
                  </>
                )}
              </div>
            </>
          )}
        </>
      )}

      {isModalOpen && (
        <AddQuickReplyModal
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

export default WhatsAppChatView;
