"use client";

import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import { FiEye } from "react-icons/fi"; // Using react-icons for the View icon
import "react-toastify/dist/ReactToastify.css";

const initialComments = [
  {
    id: 1,
    pageName: "Tech Savvy",
    post: "Exploring the latest smartphone features...",
    comment: "I love the camera improvements!",
  },
  {
    id: 2,
    pageName: "Health Tips BD",
    post: "5 ways to improve your mental health",
    comment: "Great tips, especially meditation.",
  },
  {
    id: 3,
    pageName: "Travel Diaries",
    post: "Hidden beaches you must visit",
    comment: "Can't wait to visit these places!",
  },
];

const Comments = () => {
  const [comments, setComments] = useState(initialComments);
  const [selectedComment, setSelectedComment] = useState(null);

  const openComment = (comment) => {
    setSelectedComment(comment);
  };

  const closeModal = () => {
    setSelectedComment(null);
  };

  const CommentModal = ({ comment }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full mx-4 shadow-lg relative">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Comment on post by {comment.pageName}
        </h3>
        <p className="mb-2">
          <span className="font-semibold">Post: </span>
          {comment.post}
        </p>
        <p>
          <span className="font-semibold">Comment: </span>
          {comment.comment}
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
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Comments</h2>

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
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {comments.map((comment) => (
              <tr
                key={comment.id}
                className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
              >
                <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                  {comment.pageName}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600 truncate max-w-xs">
                  {comment.post.length > 50
                    ? comment.post.slice(0, 50) + "..."
                    : comment.post}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600 truncate max-w-xs">
                  {comment.comment.length > 50
                    ? comment.comment.slice(0, 50) + "..."
                    : comment.comment}
                </td>
                <td className="py-3 px-4 text-sm">
                  <button
                    onClick={() => openComment(comment)}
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

      {selectedComment && <CommentModal comment={selectedComment} />}
    </div>
  );
};

export default Comments;
