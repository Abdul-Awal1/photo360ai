"use client";

import PostsSkeletonLoader from "@/components/Dashboard/Loader/PostsSkeletonLoader";
import React, { useEffect, useState } from "react";
import { FiEye } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReactPaginate from "react-paginate";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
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
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("posts............", data.data);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setPosts(data.data.postList); // Uncomment if needed
        setIsLoading(false);
        // setIsLoading2(false);
      }
    } catch (error) {
      setIsLoading(false);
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

  const PostModal = ({ post, closeModal }) => {
    return (
      <div className="fixed inset-0 z-50 p-6 flex items-center justify-center bg-black bg-opacity-40">
        <div className="bg-white rounded-xl shadow-xl w-full mx-4 animate-fadeIn relative max-w-4xl max-h-[90vh] flex flex-col overflow-y-auto">
          {/* Close Icon */}
          <button
            onClick={closeModal}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg"
          >
            ✕
          </button>

          {/* Modal Content */}
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {post.pageName}
            </h3>

            {/* Optional Image */}
            {/* {post?.photo && (
              <img
                src={`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/uploads/${post.photo}`}
                alt={post.pageName}
                className="w-full rounded-md mb-4 object-cover max-h-64"
              />
            )} */}

            {/* Meta Info */}
            <div className="flex justify-between text-sm text-gray-500 mb-3">
              {/* <span>By: {post.username || "Unknown"}</span> */}
              {/* <span>
                Date:{" "}
                {post?.updatedAt
                  ? new Date(post.updatedAt).toLocaleString(undefined, {
                      dateStyle: "short",
                      timeStyle: "short",
                    })
                  : "N/A"}
              </span> */}
            </div>

            {/* Post Content */}
            <p className="text-gray-700 text-sm whitespace-pre-line">
              {post?.content}
            </p>

            {/* Close Button */}
            <div className="mt-6 text-right">
              <button
                onClick={closeModal}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Pagination State and Logic
  const [currentPage, setCurrentPage] = useState(1); // Current page number
  const userPerPage = 10; // Number of posts to display per page
  const totalPages = Math.ceil(posts.length / userPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstPost = indexOfLastUser - userPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastUser); // Posts for the current page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  // NEW: Function to handle page change event from react-paginate
  const handlePageClick = (data) => {
    goToPage(data.selected + 1);
  };
  return (
    <>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Posts</h2>
        {isLoading ? (
          <>
            <PostsSkeletonLoader />
          </>
        ) : (
          <>
            {posts.length > 0 ? (
              <>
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
                      {currentPosts.map((post) => (
                        <tr
                          key={post._id}
                          className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                            {post.pageName}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600 truncate max-w-xs">
                            {post?.content
                              ? post?.content.slice(0, 50)
                              : "No content"}
                            ...
                          </td>
                          <td className="py-3 px-4 text-sm">
                            <button
                              onClick={() => openPost(post)}
                              className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 rounded-lg bg-blue-100 hover:bg-blue-200"
                            >
                              <FiEye className="mr-1" /> View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="w-full flex justify-center pt-8 pb-12 mt-4">
                      <ReactPaginate
                        previousLabel={"Previous"}
                        nextLabel={"Next"}
                        breakLabel={"..."}
                        pageCount={totalPages}
                        marginPagesDisplayed={3}
                        pageRangeDisplayed={1}
                        onPageChange={handlePageClick}
                        forcePage={currentPage - 1}
                        containerClassName={
                          "flex flex-wrap justify-center items-center gap-1 sm:gap-2 max-w-full"
                        }
                        pageClassName={"page-item flex-shrink-0 mb-1"}
                        pageLinkClassName={
                          "px-3 py-1 sm:px-4 sm:py-2 rounded-md border text-blue-600 transition-colors hover:bg-blue-100 border-blue-400 text-sm"
                        }
                        breakClassName={"page-item flex-shrink-0 mb-1"}
                        breakLinkClassName={
                          "page-link px-3 py-1 sm:px-4 sm:py-2 text-sm"
                        }
                        previousClassName={"page-item flex-shrink-0 mb-1"}
                        previousLinkClassName={
                          "px-3 py-1 sm:px-4 sm:py-2 rounded-md border text-blue-600 transition-colors hover:bg-blue-100 border-blue-400 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 text-sm"
                        }
                        nextClassName={"page-item flex-shrink-0 mb-1"}
                        nextLinkClassName={
                          "px-3 py-1 sm:px-4 sm:py-2 rounded-md border text-blue-600 transition-colors hover:bg-blue-100 border-blue-400 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 text-sm"
                        }
                        activeClassName={"active"}
                        activeLinkClassName={
                          "bg-blue-600 text-white border-blue-600"
                        }
                      />
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <p className="text-gray-500 text-center py-8">No Page found.</p>
              </>
            )}
          </>
        )}

        <ToastContainer />

        {selectedPost && (
          <PostModal post={selectedPost} closeModal={closeModal} />
        )}
      </div>
    </>
  );
};

export default Posts;
