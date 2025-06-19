 "use client";
 import React, { useEffect, useState } from "react";

 const CommentListComponent = ({ post, onBack, comments, setComments, generateAIReply }) => {
    const [activeTab, setActiveTab] = useState('positive'); // 'positive' or 'negative'
    const [currentPage, setCurrentPage] = useState(1);
    const [commentsPerPage] = useState(5);
    const [aiReplyLoading, setAiReplyLoading] = useState(null); // Tracks the comment ID being replied to
  
    // Filter comments based on post and tab
    const positiveComments = comments.filter(c => c.postId === post.id && !c.isFlagged);
    const negativeComments = comments.filter(c => c.postId === post.id && c.isFlagged);
  
    const commentsToDisplay = activeTab === 'positive' ? positiveComments : negativeComments;
  
    // Pagination Logic
    const indexOfLastComment = currentPage * commentsPerPage;
    const indexOfFirstComment = indexOfLastComment - commentsPerPage;
    const currentComments = commentsToDisplay.slice(indexOfFirstComment, indexOfLastComment);
    const totalPages = Math.ceil(commentsToDisplay.length / commentsPerPage);
  
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
  
    useEffect(() => {
      // Reset to first page when tab changes
      setCurrentPage(1);
    }, [activeTab]);
  
    const handleAiReply = async (commentId, commentText) => {
      setAiReplyLoading(commentId);
      const prompt = `Generate a friendly and helpful reply to this comment: "${commentText}"`;
      const replyText = await generateAIReply(prompt);
  
      setComments(prevComments => {
        return prevComments.map(comment => {
          if (comment.id === commentId) {
            const newReply = {
              id: `r${Date.now()}`,
              author: 'AI Assistant',
              text: replyText,
              timestamp: new Date().toISOString(),
            };
            const updatedReplies = comment.replies ? [...comment.replies, newReply] : [newReply];
            return { ...comment, replies: updatedReplies };
          }
          return comment;
        });
      });
  
      setAiReplyLoading(null);
    };


    const renderComment = (comment) => (
        <div key={comment.id} className={`p-4 rounded-lg shadow-sm border ${comment.isFlagged ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}>
            <div className="flex justify-between items-start">
                <div>
                    <p className="font-semibold text-gray-800">{comment.author}</p>
                    <p className="text-sm text-gray-600 mt-1">{comment.text}</p>
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0 ml-4">{new Date(comment.timestamp).toLocaleString()}</span>
            </div>
            {comment.aiSuggestedReply && (
                 <div className="mt-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <p className="text-xs font-semibold text-indigo-700 mb-1">AI Suggested Reply:</p>
                    <p className="text-sm text-indigo-800">{comment.aiSuggestedReply}</p>
                    <div className="mt-2 flex space-x-2">
                        <button className="text-xs bg-indigo-600 text-white py-1 px-2 rounded hover:bg-indigo-700 transition duration-200">Reply</button>
                        <button className="text-xs bg-gray-200 text-gray-700 py-1 px-2 rounded hover:bg-gray-300 transition duration-200">Edit & Reply</button>
                    </div>
                </div>
            )}
             <div className="mt-3 flex space-x-4 text-sm pt-2 border-t border-gray-100">
                <button 
                  onClick={() => handleAiReply(comment.id, comment.text)}
                  className="text-indigo-600 hover:underline flex items-center"
                  disabled={aiReplyLoading === comment.id}
                >
                  {aiReplyLoading === comment.id ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating...
                    </>
                  ) : (
                    'Reply with AI'
                  )}
                </button>
                <button className="text-gray-600 hover:underline">Hide</button>
                <button className="text-red-600 hover:underline">Delete</button>
            </div>
            {/* Replies Section */}
            {comment.replies && comment.replies.length > 0 && (
                <div className="mt-4 pl-8 border-l-2 border-gray-200 space-y-3">
                    {comment.replies.map(reply => (
                        <div key={reply.id} className="bg-gray-50 p-3 rounded-md">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-semibold text-gray-700 text-sm">{reply.author}</p>
                                    <p className="text-sm text-gray-600 mt-1">{reply.text}</p>
                                </div>
                                <span className="text-xs text-gray-400 flex-shrink-0 ml-4">{new Date(reply.timestamp).toLocaleString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
  
    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <button onClick={onBack} className="flex items-center text-indigo-600 hover:text-indigo-800 font-semibold mb-6 group">
                <svg className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Back to Posts
            </button>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Comments for Post</h2>
            <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-200">
                <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
            </div>
  
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button
                        onClick={() => setActiveTab('positive')}
                        className={`${
                            activeTab === 'positive'
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                        Positive Comments ({positiveComments.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('negative')}
                        className={`${
                            activeTab === 'negative'
                                ? 'border-red-500 text-red-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                        Negative Comments ({negativeComments.length})
                    </button>
                </nav>
            </div>
  
            {/* Comments List */}
            <div className="space-y-4">
                {currentComments.length > 0 ? currentComments.map(renderComment) : (
                    <p className="text-gray-500 text-center py-8">No {activeTab} comments for this post.</p>
                )}
            </div>
  
            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-between items-center mt-6">
                    <span className="text-sm text-gray-600">
                        Showing {indexOfFirstComment + 1} to {Math.min(indexOfLastComment, commentsToDisplay.length)} of {commentsToDisplay.length} comments
                    </span>
                    <div className="flex items-center">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-3 py-1 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                            <button
                                key={number}
                                onClick={() => paginate(number)}
                                className={`px-3 py-1 text-sm font-medium border-t border-b ${currentPage === number ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
                            >
                                {number}
                            </button>
                        ))}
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
        </div>
    );
  };

  export default CommentListComponent;