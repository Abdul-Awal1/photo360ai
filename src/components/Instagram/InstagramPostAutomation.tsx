"use client";
import axios from "axios";
import React, { useState, useEffect } from "react";
import { FaInstagram } from "react-icons/fa";

const InstagramPostAutomation: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isConnected, setIsConnected] = useState(false); // track Instagram connection
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Mock pages
  const pages = [
    { id: "insta1", name: "@MyBrand", platform: "Instagram", status: "Active" },
    {
      id: "insta2",
      name: "@CoolPage",
      platform: "Instagram",
      status: "Inactive",
    },
  ];

  const platformPages = pages.filter((p) => p.platform === "Instagram");
  const selectedPage = pages.find((p) => p.id === selectedPageId);

  // Mock posts and comments
  const allPosts = [
    {
      id: "post3",
      pageId: "insta1",
      content: "Behind the scenes of our latest photoshoot! 📸 #MyBrand",
      image: "https://placehold.co/600x600/bae6fd/1e293b?text=BTS",
      stats: "5.6k Likes, 891 Comments",
    },
    {
      id: "post3",
      pageId: "insta2",
      content: "Behind the scenes of our latest photoshoot! 📸 #MyBrand",
      image: "https://placehold.co/600x600/bae6fd/1e293b?text=BTS",
      stats: "5.6k Likes, 891 Comments",
    },
  ];

  const allComments = [
    {
      id: "comment3",
      postId: "post3",
      author: "InstaFan",
      text: "So cool! 🔥",
      reply: null,
    },
  ];

  const filteredPosts = allPosts.filter((p) => p.pageId === selectedPageId);
  const filteredComments = allComments.filter(
    (c) => c.postId === selectedPostId
  );
  useEffect(() => {
    getAllInstagramPages();
  }, []);

  const getAllInstagramPages = async () => {
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/instagram-page/get-all-instagram-pages`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify({ email: email }), // body must be a JSON string
      }
    )
      .then((response) => {
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          // localStorage.clear();
          // window.location.replace("/auth/signin");
        } else {
          // setIsLoading(false);
          console.log("reload insta", data.data);
          // setData(data.data);
        }
      })
      .catch((error) => {
        // setIsLoading(false);
        console.error("Error:", error);
      });
  };
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* ----------------- Not connected ----------------- */}
      {!isConnected ? (
        <div className="flex flex-col items-center justify-center h-[500px] text-center">
          <div className="mb-6 w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white text-5xl shadow-lg">
            <FaInstagram />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Connect Instagram to Continue
          </h2>
          <p className="text-gray-600 mb-6 max-w-xs">
            Please connect your Instagram account to automate posts and manage
            comments.
          </p>
          <button
            onClick={() => setIsConnected(true)}
            className="flex items-center justify-center px-6 py-3 bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-90 text-white text-lg font-semibold rounded-lg shadow-md transition">
            <FaInstagram className="mr-2" /> Connect Instagram
          </button>
        </div>
      ) : !selectedPageId ? (
        /* ----------------- Page selection ----------------- */
        <>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Instagram Post Automation: Select an Account
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformPages.map((page) => (
              <div
                key={page.id}
                onClick={() => setSelectedPageId(page.id)}
                className="bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 cursor-pointer hover:shadow-lg hover:border-indigo-500 transition-all">
                <h4 className="text-lg font-bold text-gray-800 mb-2">
                  {page.name}
                </h4>
                <p className="text-sm text-gray-500">{page.platform}</p>
              </div>
            ))}
          </div>
        </>
      ) : !selectedPostId ? (
        /* ----------------- Post selection ----------------- */
        <>
          <button
            onClick={() => setSelectedPageId(null)}
            className="flex items-center text-sm text-indigo-600 hover:text-indigo-800 font-semibold mb-6">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"></path>
            </svg>
            Back to Accounts
          </button>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Select a Post from {selectedPage.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => setSelectedPostId(post.id)}
                className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer border hover:border-indigo-500 transition-all">
                {post.image && (
                  <img
                    src={post.image}
                    alt="Post content"
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <p className="text-gray-600 text-sm mb-2 truncate">
                    {post.content}
                  </p>
                  <p className="text-xs text-gray-500">{post.stats}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* ----------------- Comments / Replies ----------------- */
        <>
          <button
            onClick={() => setSelectedPostId(null)}
            className="flex items-center text-sm text-indigo-600 hover:text-indigo-800 font-semibold mb-6">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"></path>
            </svg>
            Back to Posts
          </button>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Replies for Post
          </h2>
          <div className="space-y-4">
            {filteredComments.map((comment) => (
              <div
                key={comment.id}
                className="bg-gray-50 p-4 rounded-lg border">
                {comment.author !== "Admin" && (
                  <p className="font-semibold text-gray-800">
                    {comment.author}
                  </p>
                )}
                {comment.text && (
                  <p className="text-gray-700 my-1">{comment.text}</p>
                )}
                {comment.reply && (
                  <div
                    className={`mt-2 p-3 rounded-lg border ${
                      comment.author !== "Admin"
                        ? "ml-6 bg-indigo-50 border-indigo-200"
                        : "bg-green-50 border-green-200"
                    }`}>
                    <p
                      className={`font-semibold text-sm ${
                        comment.author !== "Admin"
                          ? "text-indigo-800"
                          : "text-green-800"
                      }`}>
                      AI Reply
                    </p>
                    <p
                      className={`text-sm ${
                        comment.author !== "Admin"
                          ? "text-indigo-700"
                          : "text-green-700"
                      }`}>
                      {comment.reply}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default InstagramPostAutomation;
