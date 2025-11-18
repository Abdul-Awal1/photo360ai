"use client";

import React, { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";

interface QuickReply {
  description: string;
  question: string;
  answer: string;
}

interface AddQuickReplyModalInboxProps {
  onClose: () => void;
  onSave: (replies: QuickReply[]) => void;
}

const AddQuickReplyModalInbox: React.FC<AddQuickReplyModalInboxProps> = ({
  onClose,
  onSave,
}) => {
  const [replies, setReplies] = useState<QuickReply[]>([
    { description: "", question: "", answer: "" },
  ]);

  const handleAddReply = () => {
    if (replies.length >= 100)
      return alert("You can add up to 100 quick replies.");

    setReplies([...replies, { description: "", question: "", answer: "" }]);
  };

  const handleChange = (
    index: number,
    field: keyof QuickReply,
    value: string
  ) => {
    const updated = [...replies];
    updated[index][field] = value;
    setReplies(updated);
  };

  const handleRemove = (index: number) => {
    const updated = replies.filter((_, i) => i !== index);
    setReplies(updated);
  };

  const handleSave = () => {
    const validReplies = replies.filter(
      (r) =>
        r.description.trim() !== "" &&
        r.question.trim() !== "" &&
        r.answer.trim() !== ""
    );
    onSave(validReplies);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-6 max-w-2xl w-full max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">Add Quick Replies</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-3xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="overflow-y-auto flex-grow pr-2 space-y-4">
          {replies.map((reply, index) => (
            <div
              key={index}
              className="p-3 bg-gray-50 rounded-lg border border-gray-200 relative"
            >
              <button
                onClick={() => handleRemove(index)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                title="Remove"
              >
                <FiTrash2 size={18} />
              </button>

              <label className="block text-sm font-medium text-gray-600 mb-1">
                Quick Reply {index + 1}
              </label>

              {/* ➤ DESCRIPTION FIELD */}
              <input
                type="text"
                value={reply.description}
                onChange={(e) =>
                  handleChange(index, "description", e.target.value)
                }
                placeholder="Enter description..."
                className="w-full mb-3 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
              />

              <div className="grid md:grid-cols-2 gap-3">
                {/* ➤ QUESTION FIELD */}
                <input
                  type="text"
                  value={reply.question}
                  onChange={(e) =>
                    handleChange(index, "question", e.target.value)
                  }
                  placeholder="Enter question (e.g. What are your hours?)"
                  className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                />

                {/* ➤ ANSWER FIELD */}
                <input
                  type="text"
                  value={reply.answer}
                  onChange={(e) =>
                    handleChange(index, "answer", e.target.value)
                  }
                  placeholder="Enter reply text..."
                  className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                />
              </div>
            </div>
          ))}

          <button
            onClick={handleAddReply}
            disabled={replies.length >= 100}
            className="mt-2 flex items-center gap-2 text-green-600 hover:text-green-800 font-medium py-2 px-4 rounded-md border-2 border-dashed border-green-400 hover:bg-green-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiPlus />
            Add Another Reply
          </button>
        </div>

        <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-6 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddQuickReplyModalInbox;
