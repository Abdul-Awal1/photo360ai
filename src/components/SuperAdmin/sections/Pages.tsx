"use client";
import SkeletonPagesSuperAdmin from "@/components/Dashboard/Loader/SkeletonPagesSuperAdmin";
import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Pages = () => {
  const [pages, setPages] = useState([]);
  const [disConnectingPageId, setDisConnectingPageId] = useState(null);
  const [confirmDisConnectingPage, setConfirmDisConnectingPage] =
    useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const getPageLists = async () => {
    //  setIsLoading(true);
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/get-pages-by-superadmin`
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
      console.log("pages............", data.data);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setPages(data.data.pageList); // Uncomment if needed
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
    getPageLists();
  }, []);

  const handleDisconnect = (id) => {
    setConfirmDisConnectingPage(id);
    setTimeout(() => {
      setPages((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isConnected: false } : p))
      );
      toast.success("Page Disabled successfully!");
      setConfirmDisConnectingPage(null);
      setDisConnectingPageId(null);
    }, 1500);
  };

  const cancelDelete = () => {
    setDisConnectingPageId(null);
  };

  const DeleteConfirmationModal = ({ pageId, pageName }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Disable</h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to Disable {pageName.trim()}?
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={cancelDelete}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDisconnect(pageId)}
            disabled={confirmDisConnectingPage === pageId}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {confirmDisConnectingPage === pageId ? (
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
                Disabling.....
              </>
            ) : (
              "Yes, Disable"
            )}
          </button>
        </div>
      </div>
    </div>
  );
  // Pagination State and Logic
  const [currentPage, setCurrentPage] = useState(1); // Current page number
  const userPerPage = 10; // Number of posts to display per page
  const totalPages = Math.ceil(pages.length / userPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstPost = indexOfLastUser - userPerPage;
  const currentPosts = pages.slice(indexOfFirstPost, indexOfLastUser); // Posts for the current page
  // Function to navigate to a specific page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Pages</h2>
      {isLoading ? (
        <>
          <SkeletonPagesSuperAdmin />
        </>
      ) : (
        <>
          {pages.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Page Name
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Owner
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentPosts.map((page) => (
                      <tr
                        key={page.id}
                        className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                          {page.name}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                          {page.owner}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              page.isConnected
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {page.isConnected ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          {page.isConnected ? (
                            <button
                              onClick={() => setDisConnectingPageId(page.id)}
                              className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 rounded-lg bg-red-100 hover:bg-red-200"
                            >
                              Disable
                            </button>
                          ) : (
                            <button
                              onClick={() => handleConnect(page.id)}
                              className="text-green-600 hover:text-green-800 text-sm font-medium px-3 py-1 rounded-lg bg-green-100 hover:bg-green-200"
                            >
                              Enable
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* Pagination Controls */}
                {pages.length > userPerPage && (
                  <div className="flex justify-center mt-16 space-x-2 flex-wrap">
                    <button
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                        currentPage === 1
                          ? "opacity-50 cursor-not-allowed bg-gray-200"
                          : "hover:bg-blue-100 border-blue-400"
                      }`}
                    >
                      Previous
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => goToPage(i + 1)}
                        className={`px-4 py-2 rounded-md border transition-colors ${
                          currentPage === i + 1
                            ? "bg-blue-600 text-white border-blue-600"
                            : "text-blue-600 hover:bg-blue-100 border-blue-400"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                        currentPage === totalPages
                          ? "opacity-50 cursor-not-allowed bg-gray-200"
                          : "hover:bg-blue-100 border-blue-400"
                      }`}
                    >
                      Next
                    </button>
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

      {disConnectingPageId && (
        <DeleteConfirmationModal
          pageId={disConnectingPageId}
          pageName={
            pages.find((p) => p.id === disConnectingPageId)?.name || "page"
          }
        />
      )}
    </div>
  );
};

export default Pages;
