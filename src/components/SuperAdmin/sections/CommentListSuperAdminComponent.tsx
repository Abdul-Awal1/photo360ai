"use client";
import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlus, FiRefreshCw, FiTrash2 } from "react-icons/fi";
import SkeletonComment from "@/components/Dashboard/Loader/SkeletonComment";
import AdditionalInfoPost from "@/components/Dashboard/Common/AdditionalInfoPost";
interface postData {
  post: {};
  onBack: () => void;
}
const CommentListSuperAdminComponent: React.FC<postData> = ({
  post,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState("positive"); // 'positive' or 'negative'
  const [currentPage, setCurrentPage] = useState(1);
  const [commentsPerPage] = useState(5);
  const [aiReplyLoading, setAiReplyLoading] = useState();
  const [aiReplySendLoading, setAiReplySendLoading] = useState();
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [replyText, setReplyText] = useState("");
  const [activeReplyIndex, setActiveReplyIndex] = useState(null);

  const handleCancelReply = () => {
    setActiveReplyIndex(null); // Close the reply box
    setReplyText(""); // Clear the reply text
    setAiReplyLoading(null); // Stop any loading
  };

  const [isLoading2, setIsLoading2] = useState(false);
  const handleRefresh = () => {
    setIsLoading2(true);
    setIsLoading(true);
  };

  useEffect(() => {
    if (isLoading2) {
      setTimeout(async () => {
        await getCommentsListsByPostId(post);
      }, 1000);
    }
  }, [isLoading2]);

  const structuredCommentsArray = Object.values(
    comments
      .filter((c) => c.postId === post.postId)
      .reduce((acc, curr) => {
        if (curr.CommentType === "comment") {
          acc[curr.commentId] = { ...curr, replies: [] };
        } else if (curr.CommentType === "reply") {
          if (acc[curr.parentId]) {
            acc[curr.parentId].replies.push(curr);
          } else {
            acc[curr.parentId] = { replies: [curr] };
          }
        }
        return acc;
      }, {})
  );

  const positiveComments = structuredCommentsArray.filter(
    (c) => c.sentiment !== "Negative"
  );
  // console.log("positiveComments---", positiveComments);

  const negativeComments = structuredCommentsArray.filter(
    (c) => c.sentiment === "Negative"
  );

  const commentsToDisplay =
    activeTab === "positive" ? positiveComments : negativeComments;

  // Pagination Logic
  const indexOfLastComment = currentPage * commentsPerPage;
  const indexOfFirstComment = indexOfLastComment - commentsPerPage;
  const currentComments = commentsToDisplay.slice(
    indexOfFirstComment,
    indexOfLastComment
  );
  const totalPages = Math.ceil(commentsToDisplay.length / commentsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  useEffect(() => {
    if (post) {
      getCommentsListsByPostId(post);
    }
  }, [post]);

  const getCommentsListsByPostId = async (post) => {
    setIsLoading(true);
    const email = localStorage.getItem("email");
    //  const email = "biswasalisha44@gmail.com";

    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/get-all-comments-of-a-post-by-superadmin`
    );
    // url.searchParams.append("pageId", post.pageId);
    // url.searchParams.append("postId", post.postId);
    // url.searchParams.append("createdBy", email);

    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // correct placement
        body: JSON.stringify({
          pageId: post.pageId,
          postId: post.postId,
        }),
        // No body in GET requests
      });

      if (!response.ok) {
        setIsLoading2(false);
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("postId", data?.data);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setComments(data?.data); // Uncomment if needed
        setIsLoading(false);
        setIsLoading2(false);
      }
    } catch (error) {
      setIsLoading(false);
      setIsLoading2(false);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };

  const renderComment = (comment, index) => (
    <div
      key={comment.commentId}
      className={`p-4 rounded-lg shadow-sm border ${
        comment.sentiment === "Negative"
          ? "border-red-300 bg-red-50"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-gray-800">{comment.commentorName}</p>
          <p className="text-sm text-gray-600 mt-1">{comment.content}</p>
        </div>
        <span className="text-xs text-gray-500 flex-shrink-0 ml-4">
          {new Date(comment.createdAt).toLocaleString()}
        </span>
      </div>
      {/* This is the new reply input block */}
      {activeReplyIndex === index && comment.sentiment === "Negative" && (
        <div className="mt-4 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
          <label
            htmlFor={`reply-${comment.commentId}`}
            className="text-sm font-semibold text-indigo-800"
          >
            Reply to {comment.commentorName}
          </label>
          <textarea
            id={`reply-${comment.id}`}
            className="mt-2 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            rows="3"
            placeholder="Write your reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          ></textarea>
          <div className="mt-2 flex justify-end">
            <div className="mt-2 flex justify-end space-x-2">
              <button
                onClick={() => handleCancelReply()}
                className="bg-gray-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-200 ease-in-out"
              >
                Cancel
              </button>
              <button
                // onClick={() => handleSendReply(comment.commentId, replyText)}
                className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200 ease-in-out flex justify-center items-center"
                disabled={
                  !replyText.trim() || aiReplySendLoading === comment.commentId
                }
              >
                {aiReplySendLoading === comment.commentId ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-1 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending Reply...
                  </>
                ) : (
                  "Send Reply"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="mt-3 flex space-x-4 text-sm pt-2 border-t border-gray-100">
        {comment.sentiment === "Negative" ? <></> : <></>}
      </div>
      {/* Replies Section */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 pl-8 border-l-2 border-gray-200 space-y-3">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="bg-gray-50 p-3 rounded-md">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-700 text-sm">
                    {reply.commentorName}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{reply.content}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0 ml-4">
                  {new Date(reply.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const handleOpenAdditionalInfo = () => {
    setIsInfoModalOpen(true);
  };

  return (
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
        Back to Posts
      </button>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Comments for Post
        </h2>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-1.5 px-4 rounded-md shadow-sm transition"
        >
          <FiRefreshCw className="h-5 w-5" />
          Refresh
        </button>
      </div>
      {/* <div className="mb-6 text-right">
        <button
          onClick={() => handleOpenAdditionalInfo()}
          className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200 ease-in-out"
        >
          Provide Additional Information
        </button>
        <p className="text-xs text-gray-500 mt-2">
          Give some additional information about your business or manage this
          post where you can hide this information from the facebook or the
          user. which will reply with using the reply master ai like this.
        </p>
      </div> */}
      <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-200">
        <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
      </div>
      {isLoading ? (
        <>
          <SkeletonComment />
        </>
      ) : (
        <>
          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab("positive")}
                className={`${
                  activeTab === "positive"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Positive Comments({positiveComments.length})
              </button>
              <button
                onClick={() => setActiveTab("negative")}
                className={`${
                  activeTab === "negative"
                    ? "border-red-500 text-red-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Negative Comments({negativeComments.length})
              </button>
            </nav>
          </div>
          {/* Comments List */}
          <div className="space-y-4">
            {currentComments.length > 0 &&
            (positiveComments.length > 0 || negativeComments.length > 0) ? (
              currentComments.map(renderComment)
            ) : (
              <>
                <p className="text-gray-500 text-center py-8">
                  No {activeTab} comments for this post.
                </p>
              </>
            )}
          </div>
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center mt-6">
              <span className="text-sm text-gray-600">
                Showing {indexOfFirstComment + 1} to{" "}
                {Math.min(indexOfLastComment, commentsToDisplay.length)} of{" "}
                {commentsToDisplay.length} comments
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
        </>
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
      {isInfoModalOpen && (
        <AdditionalInfoPost
          onClose={() => setIsInfoModalOpen(false)}
          post={post}
        />
      )}
    </div>
  );
};

export default CommentListSuperAdminComponent;
