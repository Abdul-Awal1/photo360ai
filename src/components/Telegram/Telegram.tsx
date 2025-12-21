"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Telegram() {
  const [userEmail, setUserEmail] = useState("");
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  useEffect(() => {
    // এই ব্লকটি শুধুমাত্র ব্রাউজারে মাউন্ট হওয়ার পরেই চলবে
    if (typeof window !== "undefined") {
      const email = localStorage.getItem("email") || "";
      setUserEmail(email);
    }
    const fetchChats = async (email) => {
      if (!email) return;
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/telegram/conversations?email=${email}`
      );
      setConversations(res.data);
    };
    // localStorage লোড হওয়ার পর চ্যাট fetch শুরু করুন
    if (userEmail) {
      fetchChats(userEmail);
    }
    // রিয়েল টাইম আপডেটের জন্য এখানে setInterval বা Socket.io ব্যবহার করা যায়
  }, [userEmail]);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-1/3 border-r bg-gray-50 overflow-y-auto">
        <h2 className="p-4 font-bold border-b">Automated Chats</h2>
        {conversations?.map((conv) => (
          <div
            key={conv._id}
            onClick={() => setSelectedChat(conv)}
            className={`p-4 border-b cursor-pointer hover:bg-gray-100 ${
              selectedChat?._id === conv._id ? "bg-blue-100" : ""
            }`}
          >
            <div className="font-semibold">{conv.chatTitle}</div>
            <div className="text-xs text-gray-500">
              {" "}
              via {conv.telegramSessionId?.phoneNumber}
            </div>
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div className="w-2/3 flex flex-col bg-white">
        {selectedChat ? (
          <>
            <div className="p-4 border-b shadow-sm font-bold">
              Chat with {selectedChat.chatTitle}
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {selectedChat.messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.sender === "me" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`p-3 rounded-lg max-w-xs ${
                      msg.sender === "me"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-black"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a chat
          </div>
        )}
      </div>
    </div>
  );
}
