import React from "react";
import { FaTelegramPlane, FaTimes } from "react-icons/fa";

interface TelegramPopupModalProps {
  open: boolean;
  onClose: () => void;
}

const TelegramPopupModal: React.FC<TelegramPopupModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-[420px] h-[360px] p-7 rounded-2xl shadow-xl relative flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition"
        >
          <FaTimes size={20} />
        </button>

        {/* Header with Icon */}
        <div className="flex items-center gap-3 mb-5">
          <FaTelegramPlane size={34} className="text-[#0088CC]" />
          <h2 className="text-2xl font-semibold text-gray-800">
            Telegram Login
          </h2>
        </div>

        {/* Body Content */}
        <div className="flex-1 flex items-center justify-center text-gray-600 text-center px-4">
          <p>Your Telegram login content will appear here...</p>
        </div>
      </div>
    </div>
  );
};

export default TelegramPopupModal;
