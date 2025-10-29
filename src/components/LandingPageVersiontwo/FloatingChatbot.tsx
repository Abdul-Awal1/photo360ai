"use client";
import React, { useState, useEffect } from "react";
import { AiOutlineClose } from "react-icons/ai";

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  //chat.replymaster.ai/chat
  https: return (
    <div className="fixed bottom-5 right-5 w-fit h-fit z-[9999] flex items-end gap-1 animate-float">
      {/* Welcome Message Bubble */}
      {showBubble && showWelcome && (
        <div className="bg-white shadow-lg px-4 py-2 rounded-lg border flex items-center space-x-2 text-gray-700 animate-fadeIn mb-10">
          <button
            onClick={() => setShowWelcome(false)}
            className="hover:text-black text-gray-600"
          >
            <AiOutlineClose size={18} />
          </button>
          <p className="text-sm">
            Welcome to <strong>Reply Master AI</strong> Ask your query here.{" "}
            <span role="img" aria-label="wave">
              👋
            </span>
          </p>
        </div>
      )}

      {/* Floating Logo Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 flex items-center justify-center text-white text-3xl shadow-none transition-all duration-300 bg-transparent"
      >
        <img
          src="/favicon.svg"
          alt="Logo"
          className="w-16 h-16 object-contain hover:scale-110 transition-transform "
        />
      </button>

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
          <button onClick={() => setIsOpen(false)} className="text-white">
            <AiOutlineClose size={22} />
          </button>
        </div>

        <div className="flex-grow p-4 overflow-y-auto space-y-4">
          <div className="bg-gray-200 text-gray-800 rounded-2xl p-3 max-w-[80%]">
            Hi there! Have any questions about automating your replies? I can
            help!
          </div>
        </div>

        <div className="p-4 border-t">
          <form className="flex items-center space-x-2">
            <input
              type="text"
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
    </div>
  );
};

export default FloatingChatbot;
