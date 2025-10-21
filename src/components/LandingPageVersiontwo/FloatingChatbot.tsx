"use client";
import React, { useState, useEffect, useRef } from "react";
const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "ai",
      text: "Hi there! Have any questions about automating your replies? I can help!",
    },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setTimeout(() => {
      const aiResponse = {
        from: "ai",
        text: "Thanks for your question! For detailed support, please visit our Contact page or sign up for a free trial to speak with our team.",
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1500);
  };

  if (!showBubble) return null;

  return (
    <div className="fixed bottom-5 right-5 w-fit h-fit z-[9999]">
      {/* Chat Window */}
      <div
        className={`absolute bottom-20 right-0 w-80 sm:w-96 h-[500px] flex flex-col bg-white rounded-xl shadow-2xl border transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-5 pointer-events-none"
        }`}
      >
        <div className="p-4 bg-gradient-to-r from-violet-600 to-pink-500 rounded-t-xl text-white flex justify-between items-center">
          <h3 className="font-bold text-lg">Reply Master AI</h3>
          <button onClick={() => setIsOpen(false)} className="text-xl">
            &times;
          </button>
        </div>

        <div className="flex-grow p-4 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.from === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  msg.from === "user"
                    ? "bg-violet-500 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="p-4 border-t">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="Ask a question..."
            />
            <button
              type="submit"
              className="cta-button flex-shrink-0 px-5 py-3 rounded-lg"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-16 h-16 bg-gradient-to-br from-violet-500 to-pink-500 rounded-full flex items-center justify-center text-white text-3xl shadow-xl transition-all duration-300 ${
          isOpen
            ? "opacity-0 scale-0 pointer-events-none"
            : "opacity-100 scale-100 pointer-events-auto"
        }`}
      >
        <i className="far fa-comment-dots"></i>
      </button>
    </div>
  );
};
export default FloatingChatbot;
