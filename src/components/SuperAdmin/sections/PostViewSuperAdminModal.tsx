"use client";
import React, { useEffect, useState } from "react";

interface PostPopData {
  post: {};
  onClose: () => void;
}

const PostViewSuperAdminModal: React.FC<PostPopData> = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl transform transition-all scale-100 opacity-100 max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">Post Details</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1">
          <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
        </div>
        <div className="p-6 bg-gray-50 rounded-b-lg flex justify-start items-center space-x-6 text-sm text-gray-600">
          {/* <span>
            Likes:{" "}
            <span className="font-semibold text-gray-800">{post.likes}</span>
          </span> */}
          <span>
            Comments:{" "}
            <span className="font-semibold text-gray-800">
              {post?.commentCount}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};
export default PostViewSuperAdminModal;
