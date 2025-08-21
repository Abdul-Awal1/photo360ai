"use client";

import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { FiEye } from "react-icons/fi";
import "react-toastify/dist/ReactToastify.css";

const Replies = () => {
  const [replies, setReplies] = useState([]);
  const [selectedReply, setSelectedReply] = useState(null);

  const getReplyLists = async () => {
    //  setIsLoading(true);
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/get-replies-by-superadmin`
    );
    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // correct placement
      });

      if (!response.ok) {
        // setIsLoading2(false);
        // setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("comments............", data.data);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setReplies(data.data.reliesList); // Uncomment if needed
        // setIsLoading(false);
        // setIsLoading2(false);
      }
    } catch (error) {
      // setIsLoading(false);
      // setIsLoading2(false);
      console.error("Error fetching post lists by pageId:", error);
    }
  };

  useEffect(() => {
    getReplyLists();
  }, []);

  const openReply = (reply) => {
    setSelectedReply(reply);
  };

  const closeModal = () => {
    setSelectedReply(null);
  };

  const ReplyModal = ({ reply }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full mx-4 shadow-lg relative">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Reply Details for {reply.pageName}
        </h3>
        <p className="mb-2">
          <span className="font-semibold">Post: </span>
          {reply.post}
        </p>
        <p className="mb-2">
          <span className="font-semibold">Comment: </span>
          {reply.comment}
        </p>
        <p>
          <span className="font-semibold">Reply: </span>
          {reply.reply}
        </p>
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          aria-label="Close modal"
        >
          &#10005;
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Replies</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Page Name
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Post
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Comment
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Reply
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {replies.map((reply) => (
              <tr
                key={reply.id}
                className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
              >
                <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                  {reply.pageName}
                </td>
                {/* <td className="py-3 px-4 text-sm text-gray-600 truncate max-w-xs">
                  {reply.post.length > 50
                    ? reply.post.slice(0, 50) + "..."
                    : reply.post}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600 truncate max-w-xs">
                  {reply.comment.length > 50
                    ? reply.comment.slice(0, 50) + "..."
                    : reply.comment}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600 truncate max-w-xs">
                  {reply.reply.length > 50
                    ? reply.reply.slice(0, 50) + "..."
                    : reply.reply}
                </td> */}
                <td className="py-3 px-4 text-sm">
                  <button
                    onClick={() => openReply(reply)}
                    className="flex items-center text-blue-600 hover:text-blue-800 font-medium px-3 py-1 rounded-lg bg-blue-100 hover:bg-blue-200"
                  >
                    <FiEye className="mr-1" /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ToastContainer />

      {selectedReply && <ReplyModal reply={selectedReply} />}
    </div>
  );
};

export default Replies;
