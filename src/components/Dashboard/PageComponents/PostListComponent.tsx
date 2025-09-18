"use client";
import React, { useEffect, useState } from "react";
import PostViewModal from "./PostViewModal";
import CommentListComponent from "./CommentListComponent";
import SkeletonTable from "../Loader/SkeletonTable";
import { FiRefreshCw } from "react-icons/fi";
import AdditionalInfoPageModal from "../Common/AdditionalInfoPage";
interface PageData {
  page: {};
  onBack: () => void;
}

const PostListComponent: React.FC<PageData> = ({ page, onBack }) => {
  // const [posts, setPosts] = useState([
  //   // {
  //   //   id: "post1",
  //   //   pageId: "page1",
  //   //   content:
  //   //     "Exciting news! Our new summer collection just dropped. Check it out! ☀️ This collection features vibrant colors and lightweight fabrics perfect for the season. Available online and in stores now!",
  //   //   likes: 120,
  //   //   comments: 45,
  //   //   aiEnabled: true,
  //   // },
  //   // {
  //   //   id: "post2",
  //   //   pageId: "page1",
  //   //   content:
  //   //     "Thank you for being amazing customers. We are offering a 20% discount this weekend. #customerlove Use code SUMMER20 at checkout.",
  //   //   likes: 350,
  //   //   comments: 88,
  //   //   aiEnabled: true,
  //   // },
  //   // {
  //   //   id: "post3",
  //   //   pageId: "page2",
  //   //   content:
  //   //     "Our product is designed for durability and style. Learn more on our website. It comes with a 5-year warranty.",
  //   //   likes: 50,
  //   //   comments: 12,
  //   //   aiEnabled: false,
  //   // },
  //   // {
  //   //   id: "post4",
  //   //   pageId: "page1",
  //   //   content:
  //   //     "A behind-the-scenes look at how our products are made. We believe in quality and ethical sourcing. #craftsmanship",
  //   //   likes: 215,
  //   //   comments: 63,
  //   //   aiEnabled: false,
  //   // },
  // ]);
  const [comments, setComments] = useState([
    {
      id: "c1",
      postId: "post1",
      author: "Jane Doe",
      text: "Love this!",
      timestamp: "2025-06-16T10:10:00Z",
    },
    {
      id: "c2",
      postId: "post1",
      author: "John Smith",
      text: "When will the blue one be back in stock?",
      timestamp: "2025-06-16T10:12:00Z",
      aiSuggestedReply:
        "The blue variant should be back in stock next week! We'll keep you updated.",
    },
    {
      id: "c3",
      postId: "post2",
      author: "Peter Jones",
      text: "Great deal!",
      timestamp: "2025-06-16T09:00:00Z",
    },
    {
      id: "c4",
      postId: "post1",
      text: "This product is terrible and a rip-off!",
      author: "Negative Nancy",
      timestamp: "2025-06-16T04:00:00Z",
      isFlagged: true,
    },
    {
      id: "c5",
      postId: "post2",
      author: "Happy Customer",
      text: "Just used my discount code, thanks!",
      timestamp: "2025-06-16T08:00:00Z",
    },
  ]);
  const [posts, setPosts] = useState([]);
  const [viewingPost, setViewingPost] = useState(null);
  const [selectedPostForComments, setSelectedPostForComments] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(5); // Number of posts per page
  const [isLoading, setIsLoading] = useState(true);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  //const pagePosts = posts.filter((p) => p.pageId === page.pageId);
  // Ensure email is retrieved once

  const email =
    typeof window !== "undefined" ? localStorage.getItem("email") : "";

  //const email = "biswasalisha44@gmail.com";

  // Filter posts for the current page
  const pagePosts = Array.isArray(posts)
    ? posts.filter((p) => p.pageId === page?.pageId)
    : [];

  // Pagination Logic
  // const indexOfLastPost = currentPage * postsPerPage;
  // const indexOfFirstPost = indexOfLastPost - postsPerPage;
  // const currentPosts = pagePosts.slice(indexOfFirstPost, indexOfLastPost);
  // const totalPages = Math.ceil(pagePosts.length / postsPerPage);

  // const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // const togglePostAi = (postId) => {
  //   setPosts(
  //     posts.map((post) =>
  //       post.id === postId ? { ...post, aiEnabled: !post.aiEnabled } : post
  //     )
  //   );
  // };

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = pagePosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(pagePosts.length / postsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const togglePostAi = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId ? { ...post, aiEnabled: !post.aiEnabled } : post
      )
    );
  };

  // If a post is selected to view comments, render the PostCommentsList component
  // if (selectedPostForComments) {
  //   return (
  //     <CommentListComponent
  //       post={selectedPostForComments}
  //       onBack={() => setSelectedPostForComments(null)}
  //     />
  //   );
  // }
  const getPostListsByPageId = async (page) => {
    setIsLoading(true);
    // const email = localStorage.getItem("email");

    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/posts`
    );
    url.searchParams.append("pageId", page.pageId);
    // url.searchParams.append("createdBy", email);

    try {
      const response = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // correct placement

        // No body in GET requests
      });

      if (!response.ok) {
        setIsLoading2(false);
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("reload", data?.data);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setPosts(data?.data); // Uncomment if needed
        setIsLoading(false);
        setIsLoading2(false);
      }
    } catch (error) {
      setIsLoading(false);
      setIsLoading2(false);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };

  useEffect(() => {
    // const email = localStorage.getItem("email");

    // if (email) {
    if (page) {
      getPostListsByPageId(page);
    }
    // console.log("page Data", page);
    // }
    //getPostListsByPageId(page);
  }, [page]);
  const [isLoading2, setIsLoading2] = useState(false);
  const handleRefresh = () => {
    // console.log("Refreshing pages...");
    // Simulate reload
    setIsLoading2(true);
    // setTimeout(() => setIsLoading2(false), 1000);
  };
  useEffect(() => {
    // const email = localStorage.getItem("email");
    if (isLoading2) {
      getPostListsByPageId(page);
    }
  }, [isLoading2]);
  const handleOpenAdditionalInfo = () => {
    setIsInfoModalOpen(true);
  };
  return (
    <>
      {selectedPostForComments ? (
        <>
          <CommentListComponent
            post={selectedPostForComments}
            onBack={() => setSelectedPostForComments(null)}
          />
        </>
      ) : (
        <>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <button
              onClick={onBack}
              className="flex items-center text-indigo-600 hover:text-indigo-800 font-semibold mb-6 group"
            >
              <svg
                className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                ></path>
              </svg>
              Back to All Pages
            </button>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Manage Posts for:{" "}
                <span className="text-indigo-600">{page.name}</span>
              </h2>
              <button
                onClick={handleRefresh}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-1.5 px-4 rounded-md shadow-sm transition"
              >
                <FiRefreshCw className="h-5 w-5" />
                Refresh
              </button>
            </div>
            <div className="mb-6 text-right">
              <button
                onClick={() => handleOpenAdditionalInfo()}
                className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200 ease-in-out"
              >
                Provide Additional Page Information
              </button>
              <p className="text-xs text-gray-500 mt-2">
                Give some additional information about your business or manage
                this page where you can hide this information from the facebook
                or the user. which will reply with using the reply master ai
                like this.
              </p>
            </div>
            <div className="overflow-x-auto">
              {isLoading ? (
                <>
                  <SkeletonTable />
                </>
              ) : (
                <>
                  {" "}
                  <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                    <thead className="bg-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Post Content
                        </th>
                        {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Likes
              </th> */}
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Comments
                        </th>
                        {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                AI Auto-Reply
              </th> */}
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentPosts.length > 0 ? (
                        currentPosts.map((post) => (
                          <tr
                            key={post.id}
                            className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
                          >
                            <td className="py-3 px-4 text-sm text-gray-800 max-w-md">
                              {/* Make post content clickable to view comments */}
                              <button
                                onClick={() => setSelectedPostForComments(post)}
                                className="text-indigo-600 hover:underline font-semibold text-left block w-full overflow-hidden text-ellipsis whitespace-nowrap"
                              >
                                {post?.content}
                              </button>
                            </td>
                            {/* <td className="py-3 px-4 text-sm text-gray-800">
                    {post.likes}
                  </td> */}
                            <td className="py-3 px-4 text-sm text-indigo-600">
                              {post?.commentCount}
                            </td>
                            {/* <td className="py-3 px-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={post.aiEnabled}
                        onChange={() => togglePostAi(post.id)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </td> */}
                            <td className="py-3 px-4 text-sm">
                              <button
                                onClick={() => setViewingPost(post)}
                                className="text-indigo-600 hover:text-indigo-900 mr-3"
                              >
                                View Post
                              </button>
                              {/* <button className="text-green-600 hover:text-green-900">
                      Boost
                    </button> */}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="5"
                            className="text-center py-8 text-gray-500"
                          >
                            New posts will appear here.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </>
              )}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-6">
                <span className="text-sm text-gray-600">
                  Showing {indexOfFirstPost + 1} to{" "}
                  {Math.min(indexOfLastPost, pagePosts.length)} of{" "}
                  {pagePosts.length} posts
                </span>
                <div className="flex items-center">
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter((number) => {
                      return (
                        number <= 3 || // first 3 pages
                        number > totalPages - 3 || // last 3 pages
                        number === currentPage // always show current page if it's in the middle
                      );
                    })
                    .reduce((acc, number, i, array) => {
                      if (i > 0 && number - array[i - 1] > 1) {
                        acc.push("ellipsis");
                      }
                      acc.push(number);
                      return acc;
                    }, [] as (number | "ellipsis")[])
                    .map((item, index) =>
                      item === "ellipsis" ? (
                        <span
                          key={`ellipsis-${index}`}
                          className="px-2 text-sm text-gray-600"
                        >
                          ...
                        </span>
                      ) : (
                        <button
                          key={item}
                          onClick={() => paginate(item)}
                          className={`px-3 py-1 text-sm font-medium border-t border-b ${
                            currentPage === item
                              ? "bg-indigo-600 text-white border-indigo-600"
                              : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}
                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
            <PostViewModal
              post={viewingPost}
              onClose={() => setViewingPost(null)}
            />
          </div>
        </>
      )}
      {isInfoModalOpen && (
        <AdditionalInfoPageModal
          onClose={() => setIsInfoModalOpen(false)}
          // post={post}
        />
      )}
    </>
  );
};

export default PostListComponent;
