"use client";

import React, { useEffect, useState } from "react";
import { FiEye } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const initialPosts = [
  {
    id: 1,
    pageName: "Tech Savvy",
    content:
      "Discover the top 5 gadgets that will change your workflow in 2025...",
  },
  {
    id: 2,
    pageName: "Health Tips BD",
    content:
      "10 Proven methods to boost immunity during monsoon. Start today and see the difference...",
  },
  {
    id: 3,
    pageName: "Travel Diaries",
    content:
      "Top 7 hidden gems in Southeast Asia you must visit before 2026...",
  },
];

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const getPostLists = async () => {
    //  setIsLoading(true);
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/get-posts-by-superadmin`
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
      console.log("posts............", data.data);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setPosts(data.data.postList); // Uncomment if needed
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
    getPostLists();
  }, []);
  const openPost = (post) => {
    setSelectedPost(post);
  };

  const closeModal = () => {
    setSelectedPost(null);
  };

  const PostModal = ({ post }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full mx-4 shadow-lg relative">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Post by {post.pageName}
        </h3>
        <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800">
          &#10005;
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Posts</h2>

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
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr
                key={post.id}
                className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                  {post.pageName}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600 truncate max-w-xs">
                  {post.content.slice(0, 50)}...
                </td>
                <td className="py-3 px-4 text-sm">
                  <button
                    onClick={() => openPost(post)}
                    className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 rounded-lg bg-blue-100 hover:bg-blue-200">
                    <FiEye className="mr-1" /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ToastContainer />

      {selectedPost && <PostModal post={selectedPost} />}
    </div>
  );
};

export default Posts;
