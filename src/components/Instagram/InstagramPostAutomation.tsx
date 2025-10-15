"use client";
import React, { useState, useEffect } from "react";
import { FaInstagram } from "react-icons/fa";

const InstagramPostAutomation: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [selectedPageName, setSelectedPageName] = useState<string | null>(null);
  const [pages, setPages] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);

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
        setIsLoading(false);
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          // setIsLoading(false);
          console.log("reload insta", data.page);
          setPages(data.page);
          // setData(data.data);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        console.error("Error:", error);
      });
  };

  const handleChangePage = (page) => {
    console.log("page", page);
    setSelectedPageId(page.pageId);
    setSelectedPageName(page.name);
    getInstagramPosts(page.pageId);
  };

  const getInstagramPosts = async (pageId: String) => {
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/instagram-post/get-all-instagram-posts-by-page-id`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pageId: pageId }), // body must be a JSON string
      }
    )
      .then((response) => {
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          // setIsLoading(false);
          console.log("reload insta", data);
          setPosts(data.data);
          // setData(data.data);
        }
      })
      .catch((error) => {
        // setIsLoading(false);
        console.error("Error:", error);
      });
  };

  const handleChangePost = (post) => {
    console.log("post", post);
    setSelectedPostId(post.postId);
    getInstagramComments(post.postId);
  };
  const getInstagramComments = async (postId: String) => {
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/instagram-comment/get-all-instagram-comments-by-post-id`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postId: postId }), // body must be a JSON string
      }
    )
      .then((response) => {
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          // setIsLoading(false);
          console.log("reload insta", data);
          setComments(data.data);
          // setData(data.data);
        }
      })
      .catch((error) => {
        // setIsLoading(false);
        console.error("Error:", error);
      });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <p className="text-lg text-gray-600">Loading your pages...</p>
      </div>
    );
  }
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* ----------------- Not connected ----------------- */}
      {!pages || pages.length < 1 ? (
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
            // onClick={() => setIsConnected(true)}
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
            {pages.map((page) => (
              <div
                key={page.pageId}
                onClick={() => handleChangePage(page)}
                className="bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 cursor-pointer hover:shadow-lg hover:border-indigo-500 transition-all">
                <h4 className="text-lg font-bold text-gray-800 mb-2">
                  {page.name}
                </h4>
                <p className="text-sm text-gray-500">{page.userName}</p>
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
            Select a Post from {selectedPageName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.length > 0 &&
              posts.map((post) => (
                <div
                  key={post.postId}
                  onClick={() => handleChangePost(post)}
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
                    <p className="text-xs text-gray-500">{post?.stats}</p>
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
            {comments.length > 0 &&
              comments.map((comment) => (
                <div
                  key={comment.commentId}
                  className="bg-gray-50 p-4 rounded-lg border">
                  {comment.commentorName !== "Admin" && (
                    <p className="font-semibold text-gray-800">
                      {comment.commentorName}
                    </p>
                  )}
                  {comment.content && (
                    <p className="text-gray-700 my-1">{comment.content}</p>
                  )}
                  {comment.replies.length > 0 &&
                    comment.replies.map((reply) => (
                      <div
                        key={reply.commentId}
                        className={`mt-2 p-3 rounded-lg border ${
                          reply.author !== "Admin"
                            ? "ml-6 bg-indigo-50 border-indigo-200"
                            : "bg-green-50 border-green-200"
                        }`}>
                        <p
                          className={`font-semibold text-sm ${
                            reply.commentorName !== "Admin"
                              ? "text-indigo-800"
                              : "text-green-800"
                          }`}>
                          Reply
                        </p>
                        <p
                          className={`text-sm ${
                            reply.commentorName !== "Admin"
                              ? "text-indigo-700"
                              : "text-green-700"
                          }`}>
                          {reply.content}
                        </p>
                      </div>
                    ))}
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
};

export default InstagramPostAutomation;
