"use client";
import React, { useState, useEffect } from "react";
const TryDemoPage = () => {
  const [platform, setPlatform] = useState("Facebook");
  const [feature, setFeature] = useState("Comment Reply");
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isReplying, setIsReplying] = useState(false);

  const platformConfig = {
    Facebook: {
      icon: "fab fa-facebook",
      color: "text-blue-600",
      name: "Facebook Page",
    },
    Instagram: {
      icon: "fab fa-instagram",
      color: "text-pink-600",
      name: "Instagram Profile",
    },
    WhatsApp: {
      icon: "fab fa-whatsapp",
      color: "text-green-500",
      name: "WhatsApp Chat",
    },
  };

  const initialMessages = {
    "Comment Reply": [
      {
        type: "user",
        text: "Wow, I love this new product! When will it be available in Canada?",
      },
    ],
    "DM Support": [
      { type: "user", text: "Hi, I have a question about my recent order." },
    ],
    "Negative Feedback": [
      {
        type: "user",
        text: "I am really unhappy with the service I received.",
      },
    ],
  };

  const aiReplies = {
    "Comment Reply":
      "Thanks so much for the kind words! We're excited to bring it to Canada soon. Stay tuned for announcements! 🇨🇦",
    "DM Support":
      "Hello! Thanks for reaching out. To help with your order, could you please provide your order number?",
    "Negative Feedback":
      "We're so sorry to hear about your experience. We take this very seriously and would like to make things right. Could you please share more details about what happened?",
  };

  useEffect(() => {
    setMessages(initialMessages[feature] || []);
  }, [feature]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const newUserMessage = { type: "user", text: userInput };
    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");
    setIsReplying(true);

    setTimeout(() => {
      const aiResponse = {
        type: "ai",
        text:
          aiReplies[feature] ||
          "Thanks for your message! Our AI is configured to handle this.",
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsReplying(false);
    }, 1500);
  };

  return (
    <div className="pt-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Try the <span className="gradient-text">Live Demo</span>
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            See how Reply Master AI responds in real-time. Choose a platform and
            feature to begin.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-8 rounded-xl shadow-lg border border-gray-200 h-fit">
            <h3 className="text-xl font-bold mb-6">Demo Controls</h3>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                1. Choose Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              >
                <option>Facebook</option>
                <option>Instagram</option>
                <option>WhatsApp</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                2. Choose Scenario
              </label>
              <div className="space-y-2">
                <button
                  onClick={() => setFeature("Comment Reply")}
                  className={`w-full text-left p-3 rounded-lg border ${
                    feature === "Comment Reply"
                      ? "bg-violet-50 border-violet-400 text-violet-700"
                      : "bg-gray-50"
                  }`}
                >
                  Comment Reply
                </button>
                <button
                  onClick={() => setFeature("DM Support")}
                  className={`w-full text-left p-3 rounded-lg border ${
                    feature === "DM Support"
                      ? "bg-violet-50 border-violet-400 text-violet-700"
                      : "bg-gray-50"
                  }`}
                >
                  DM Support
                </button>
                <button
                  onClick={() => setFeature("Negative Feedback")}
                  className={`w-full text-left p-3 rounded-lg border ${
                    feature === "Negative Feedback"
                      ? "bg-violet-50 border-violet-400 text-violet-700"
                      : "bg-gray-50"
                  }`}
                >
                  Negative Feedback
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white h-[600px] rounded-xl shadow-lg border border-gray-200 flex flex-col">
              <div className="p-4 border-b flex items-center">
                <i
                  className={`${platformConfig[platform].icon} ${platformConfig[platform].color} text-2xl`}
                ></i>
                <span className="ml-3 font-semibold text-gray-800">
                  {platformConfig[platform].name}
                </span>
              </div>
              <div className="flex-grow p-4 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      msg.type === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs md:max-w-md p-3 rounded-2xl ${
                        msg.type === "user"
                          ? "bg-violet-500 text-white rounded-br-none"
                          : "bg-gray-200 text-gray-800 rounded-bl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isReplying && (
                  <div className="flex justify-start">
                    <div className="bg-gray-200 text-gray-800 rounded-2xl p-3 rounded-bl-none">
                      <span className="animate-pulse">...</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4 border-t">
                <form
                  onSubmit={handleSendMessage}
                  className="flex items-center space-x-2"
                >
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Type a message to test..."
                  />
                  <button
                    type="submit"
                    className="cta-button px-5 py-3 rounded-lg"
                  >
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TryDemoPage;
