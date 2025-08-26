"use client";
import React, { useEffect, useState } from "react";
import SkeletonComment from "../Loader/SkeletonComment";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlus, FiRefreshCw } from "react-icons/fi";
import AdditionalInfoPost from "../Common/AdditionalInfoPost";
interface postData {
  post: {};
  onBack: () => void;
}
const CommentListComponent: React.FC<postData> = ({ post, onBack }) => {
  //  const CommentListComponent = ({ post, onBack, comments, setComments, generateAIReply }) => {
  const [activeTab, setActiveTab] = useState("positive"); // 'positive' or 'negative'
  const [currentPage, setCurrentPage] = useState(1);
  const [commentsPerPage] = useState(5);
  const [aiReplyLoading, setAiReplyLoading] = useState(); // Tracks the comment ID being replied to
  const [aiReplySendLoading, setAiReplySendLoading] = useState(); // Tracks the comment ID being replied to
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  // Filter comments based on post and tab
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  // State to manage the reply text
  const [replyText, setReplyText] = useState("");
  const [activeReplyIndex, setActiveReplyIndex] = useState(null); //
  // New states for delete functionality
  const [deleteLoading, setDeleteLoading] = useState(null); // Track which comment is being deleted
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null); // Track which comment to confirm delete

  // Handler functions:
  const handleAiReply = (commentId, index) => {
    setActiveReplyIndex(index); // Open reply box for this specific comment
    setAiReplyLoading(commentId); // Start loading for this comment
    setReplyText(""); // Clear any existing reply text

    // Your AI reply generation logic here
    // For example:
    // generateAiReply(commentContent)
    //   .then(response => {
    //     setReplyText(response); // Set the generated reply
    //     setAiReplyLoading(null); // Stop loading
    //   })
    //   .catch(error => {
    //     console.error('Error generating AI reply:', error);
    //     setAiReplyLoading(null); // Stop loading on error
    //   });
  };

  const handleSendReply = async (commentId, text) => {
    if (!replyText.trim()) return;
    setAiReplySendLoading(commentId);

    // Your logic to send the reply
    // For example:
    // sendReply(commentId, replyText)
    //   .then(() => {
    //     setReplyText(''); // Clear the reply text
    //     setActiveReplyIndex(null); // Close the reply box
    //     // Refresh comments or update state as needed
    //   })
    //   .catch(error => {
    //     console.error('Error sending reply:', error);
    //   });

    // setIsLoading(true);
    // Get list of pages
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/fb/reply-comment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ commentId: commentId, message: text }),
          credentials: "include", // correct placement
        }
      );
      // console.log("Calling Env ",process.env.NEXT_PUBLIC_BACKEND_SERVER)

      const data = await res.json();
      // console.log("Calling data 1", data);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else if (data.status === 200) {
        toast.success(data.message || "Reply to the Comment successfully!");
        setIsLoading(true);
        setTimeout(async () => {
          await getCommentsListsByPostId(post);
        }, 5000);
      } else {
        toast.error(data.message || "Failed to reply comment");

        //setIsLoading(false);
      }
    } catch (error) {
      toast.error("An error occurred while replying the comment");
    } finally {
      setAiReplySendLoading(null);
      setActiveReplyIndex(null); // Close the reply box
      setReplyText(""); // Clear the reply text
      setAiReplyLoading(null); // Stop any loading
    }
  };

  const handleCancelReply = () => {
    setActiveReplyIndex(null); // Close the reply box
    setReplyText(""); // Clear the reply text
    setAiReplyLoading(null); // Stop any loading
  };

  const handleDeleteComment = async (commentId) => {
    setDeleteLoading(commentId); // Start loading for this specific comment

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/fb/delete-comment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ commentId: commentId }),
          credentials: "include", // correct placement
        }
      );

      const data = await res.json();
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else if (data.status === 200) {
        // Remove the comment from local state immediately for better UX
        setComments((prevComments) =>
          prevComments.filter((comment) => comment.commentId !== commentId)
        );
        // Show success message
        //  alert(data.message || "Comment deleted successfully!");
        toast.success(data.message || "Comment deleted successfully!");
        // Wait 5 seconds before refreshing from server
        setIsLoading(true);
        setTimeout(async () => {
          await getCommentsListsByPostId(post);
        }, 1000);
      } else {
        toast.error(data.message || "Failed to delete comment");
        //  alert(data.message || "Failed to delete comment");
      }
    } catch (error) {
      // console.error("Error deleting comment:", error);
      toast.error("An error occurred while deleting the comment");
    } finally {
      setDeleteLoading(null); // Stop loading
      setShowDeleteConfirm(null); // Close confirmation dialog
    }
  };
  const [isLoading2, setIsLoading2] = useState(false);
  const handleRefresh = () => {
    // console.log("Refreshing pages...");
    // Simulate reload
    setIsLoading2(true);
    setIsLoading(true);
    // setTimeout(() => setIsLoading2(false), 1000);
  };

  useEffect(() => {
    // const email = localStorage.getItem("email");
    if (isLoading2) {
      setTimeout(async () => {
        await getCommentsListsByPostId(post);
      }, 1000);
    }
  }, [isLoading2]);

  // Function to show delete confirmation
  const confirmDelete = (commentId) => {
    setShowDeleteConfirm(commentId);
  };

  // Function to cancel delete
  const cancelDelete = () => {
    setShowDeleteConfirm(null);
  };

  // // Handler for sending the reply
  // const handleSendReply = () => {
  //   // In a real app, you would send the replyText here
  //   console.log("Sending reply:", replyText);
  //   // Optionally clear the input after sending
  //   setReplyText("");
  // };
  // const positiveComments = comments.filter(
  //   (c) =>
  //     c.postId === post.postId &&
  //     c.CommentType === "comment" &&
  //     c.sentiment !== "Negative"
  // );
  // const negativeComments = comments.filter(
  //   (c) =>
  //     c.postId === post.postId &&
  //     c.CommentType === "comment" &&
  //     c.sentiment === "Negative"
  // );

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
    // Reset to first page when tab changes
    setCurrentPage(1);
  }, [activeTab]);

  useEffect(() => {}, [positiveComments, negativeComments, comments]);

  useEffect(() => {
    const email = localStorage.getItem("email");

    if (email) {
      if (post) {
        getCommentsListsByPostId(post);
      }
      // console.log("post Data", post);
    }
    //getCommentsListsByPostId(post);
  }, [post]);

  const getCommentsListsByPostId = async (post) => {
    setIsLoading(true);
    const email = localStorage.getItem("email");
    //  const email = "biswasalisha44@gmail.com";

    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/comments`
    );
    url.searchParams.append("pageId", post.pageId);
    url.searchParams.append("postId", post.postId);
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

  // Delete Confirmation Modal Component
  const DeleteConfirmationModal = ({ commentId, commentorName }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Delete Comment
        </h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete {commentorName}'s comment? This action
          cannot be undone.
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={cancelDelete}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDeleteComment(commentId)}
            disabled={deleteLoading === commentId}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {deleteLoading === commentId ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                Deleting...
              </>
            ) : (
              "Yes, Delete"
            )}
          </button>
        </div>
      </div>
    </div>
  );

  // const handleAiReply = async (commentId, commentText) => {
  //   setAiReplyLoading(commentId);
  //   const prompt = `Generate a friendly and helpful reply to this comment: "${commentText}"`;
  //   const replyText = await generateAIReply(prompt);

  //   setComments((prevComments) => {
  //     return prevComments.map((comment) => {
  //       if (comment.commentId === commentId) {
  //         const newReply = {
  //           id: `r${Date.now()}`,
  //           author: "AI Assistant",
  //           text: replyText,
  //           timestamp: new Date().toISOString(),
  //         };
  //         const updatedReplies = comment.replies
  //           ? [...comment.replies, newReply]
  //           : [newReply];
  //         return { ...comment, replies: updatedReplies };
  //       }
  //       return comment;
  //     });
  //   });

  //   setAiReplyLoading(null);
  // };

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
                onClick={() => handleSendReply(comment.commentId, replyText)}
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
        {comment.sentiment === "Negative" ? (
          <>
            <button
              onClick={() => handleAiReply(comment.commentId, index)}
              // onClick={() => setAiReplyLoading(!aiReplyLoading)}
              className="text-indigo-600 hover:underline flex items-center"
              disabled={aiReplyLoading === comment.commentId}
            >
              {/* {aiReplyLoading === comment.commentId ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-indigo-500"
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
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Generating...
                </>
              ) : (
                   "Reply Manually"
              )} */}
              "Reply Manually"
            </button>
            {/* <button className="text-gray-600 hover:underline">Hide</button> */}

            <button
              className="text-red-600 hover:underline cursor-pointer flex items-center"
              onClick={() => confirmDelete(comment.commentId)}
              disabled={deleteLoading === comment.commentId}
            >
              {deleteLoading === comment.commentId ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-1 h-4 w-4 text-red-600"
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
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </button>
          </>
        ) : (
          <></>
        )}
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

  // const AdditionalInfoModal = ({ isOpen, onClose, onSave }) => {
  //   const [description, setDescription] = useState("");
  //   const [qaPairs, setQaPairs] = useState([
  //     { id: 1, question: "", answer: "" },
  //   ]);

  //   if (!isOpen) return null;

  //   const handleAddQaPair = () => {
  //     if (qaPairs.length < 10) {
  //       setQaPairs([...qaPairs, { id: Date.now(), question: "", answer: "" }]);
  //     } else {
  //       toast.warn("You can add a maximum of 10 question-answer pairs.");
  //     }
  //   };

  //   const handleQaChange = (id, field, value) => {
  //     setQaPairs(
  //       qaPairs.map((pair) =>
  //         pair.id === id ? { ...pair, [field]: value } : pair
  //       )
  //     );
  //   };

  //   const handleRemoveQaPair = (id) => {
  //     setQaPairs(qaPairs.filter((pair) => pair.id !== id));
  //   };

  //   const handleSave = () => {
  //     // Here you would typically save the data to your backend
  //     onSave({ description, qaPairs });
  //     toast.success("Information saved successfully!");
  //     onClose();
  //   };

  //   return (
  //     <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
  //       <div className="bg-white rounded-lg shadow-2xl p-6 max-w-2xl w-full max-h-[90vh] flex flex-col">
  //         <div className="flex justify-between items-center mb-4">
  //           <h3 className="text-xl font-bold text-gray-900">
  //             Add Additional Information
  //           </h3>
  //           <button
  //             onClick={onClose}
  //             className="text-gray-500 hover:text-gray-800 text-3xl leading-none"
  //           >
  //             &times;
  //           </button>
  //         </div>
  //         <div className="overflow-y-auto flex-grow pr-2">
  //           {/* Description Section */}
  //           <div className="mb-6">
  //             <label
  //               htmlFor="description"
  //               className="block text-sm font-semibold text-gray-700 mb-2"
  //             >
  //               Description
  //             </label>
  //             <textarea
  //               id="description"
  //               className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
  //               rows="4"
  //               placeholder="Manage your post caption and also add caption or hide caption from the Facebook like this."
  //               value={description}
  //               onChange={(e) => setDescription(e.target.value)}
  //             ></textarea>
  //           </div>

  //           {/* Question Answer Section */}
  //           <div className="mb-4">
  //             <h4 className="text-lg font-semibold text-gray-800 mb-3">
  //               Question & Answer
  //             </h4>
  //             <div className="space-y-4">
  //               {qaPairs.map((pair, index) => (
  //                 <div
  //                   key={pair.id}
  //                   className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative"
  //                 >
  //                   <button
  //                     onClick={() => handleRemoveQaPair(pair.id)}
  //                     className="absolute top-2 right-2 text-red-500 hover:text-red-700"
  //                     title="Remove Q&A"
  //                   >
  //                     <FiTrash2 size={18} />
  //                   </button>
  //                   <div className="mb-2">
  //                     <label className="block text-sm font-medium text-gray-600">
  //                       Question {index + 1}
  //                     </label>
  //                     <input
  //                       type="text"
  //                       className="mt-1 w-full p-2 border border-gray-300 rounded-md"
  //                       placeholder={`Enter question ${index + 1}`}
  //                       value={pair.question}
  //                       onChange={(e) =>
  //                         handleQaChange(pair.id, "question", e.target.value)
  //                       }
  //                     />
  //                   </div>
  //                   <div>
  //                     <label className="block text-sm font-medium text-gray-600">
  //                       Answer {index + 1}
  //                     </label>
  //                     <textarea
  //                       className="mt-1 w-full p-2 border border-gray-300 rounded-md"
  //                       rows="2"
  //                       placeholder={`Enter answer ${index + 1}`}
  //                       value={pair.answer}
  //                       onChange={(e) =>
  //                         handleQaChange(pair.id, "answer", e.target.value)
  //                       }
  //                     ></textarea>
  //                   </div>
  //                 </div>
  //               ))}
  //             </div>
  //             <button
  //               onClick={handleAddQaPair}
  //               disabled={qaPairs.length >= 10}
  //               className="mt-4 flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium py-2 px-4 rounded-md border-2 border-dashed border-indigo-400 hover:bg-indigo-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
  //             >
  //               <FiPlus />
  //               Question Answer
  //             </button>
  //           </div>
  //         </div>
  //         <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
  //           <button
  //             onClick={onClose}
  //             className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
  //           >
  //             Cancel
  //           </button>
  //           <button
  //             onClick={handleSave}
  //             className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
  //           >
  //             Save
  //           </button>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };
  // const handleSaveInfo = (data) => {
  //   console.log("Saving additional info:", data);
  // };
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
      <div className="mb-6 text-right">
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
      </div>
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
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <DeleteConfirmationModal
          commentId={showDeleteConfirm}
          commentorName={
            comments.find((c) => c.commentId === showDeleteConfirm)
              ?.commentorName || "User"
          }
        />
      )}
      {isInfoModalOpen && (
        <AdditionalInfoPost
          onClose={() => setIsInfoModalOpen(false)}
          post={post}
        />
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
    </div>
  );
};

export default CommentListComponent;
