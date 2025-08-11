"use client";
import React, { ReactNode } from "react";

interface PostPopData {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  size?: string;
  children: ReactNode;
}

const PhoneSettingsModal: React.FC<PostPopData> = ({
  onClose,
  title,
  size,
  isOpen,
  children,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out">
      <div
        className={`bg-white p-6 rounded-lg shadow-xl w-full ${size} transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-modalshow`}
      >
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none p-1 rounded-full hover:bg-gray-200 transition-colors"
          >
            &times;
          </button>
        </div>
        <div>{children}</div>
      </div>
      <style>{`
        @keyframes modalshow {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-modalshow {
          animation: modalshow 0.3s forwards;
        }
      `}</style>
    </div>
  );
};
export default PhoneSettingsModal;
