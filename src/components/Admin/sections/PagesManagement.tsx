// src/components/admin/sections/PagesManagement.tsx
import SkeletonTable from "@/components/Dashboard/Loader/SkeletonTable";
import PostListComponent from "@/components/Dashboard/PageComponents/PostListComponent";
import Card from "@/components/SuperAdmin/ui/Card";
import React, { useEffect, useState, Dispatch, SetStateAction } from "react";
import { FiRefreshCw } from "react-icons/fi";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Page {
  id: string;
  name: string;
  status: string;
  aiEnabled: boolean;
  negativeDetection: boolean;
  lastSync: string;
  isConnected: boolean;
}

interface PagesManagementProps {
  pages?: Page[];
  setIsPageSubscribed: Dispatch<SetStateAction<boolean>>;
  isLoading: boolean;
  handleFBLoginWithToken: () => Promise<void>;
  setIsLoading2: boolean;
}

const PagesManagement: React.FC<PagesManagementProps> = ({
  pages,
  setIsPageSubscribed,
  isLoading,
  handleFBLoginWithToken,
  setIsLoading2,
}) => {
  const [selectedPage, setSelectedPage] = useState(null);
  const [pageIsConnect, setPageIsConnect] = useState(false);
  const [pageIsDisConnect, setPageIsDisConnect] = useState(false);
  const [connectingPageId, setConnectingPageId] = useState(null);
  const [disConnectingPageId, setDisConnectingPageId] = useState(null);
  const [confirmDisConnectingPage, setConfirmDisConnectingPage] =
    useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [commentsPerPage] = useState(5);
  const indexOfLastPage = currentPage * commentsPerPage;
  const indexOfFirstPage = indexOfLastPage - commentsPerPage;
  const currentPages = pages.slice(indexOfFirstPage, indexOfLastPage);
  const totalPages = Math.ceil(pages.length / commentsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const handleClickConnectPage = async (page) => {
    setPageIsConnect(true);
    setConnectingPageId(page?.pageId);
    const email = localStorage.getItem("email");
    //const email = "biswasalisha44@gmail.com";

    // console.log("page-------------------------------------", page);
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER + "/api/v1/fb/subscribe",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pageId: page?.pageId,
            // email: email,
          }),
          credentials: "include", // correct placement
        }
      );

      const data = await res.json();
      if (data.success) {
        // console.log("page connected====", data);
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          toast.success(`${page.name} connected successfully!`);
          setIsPageSubscribed(true);
          setPageIsConnect(false);
        }
      } else {
        toast.error(data.message || `Failed to connect ${page.name}`);
      }
    } catch (error) {
      toast.error(`An error occurred while connecting ${page.name}`);
    } finally {
      setConnectingPageId(null);
      setDisConnectingPageId(null);
      setConfirmDisConnectingPage(null);
    }
  };
  const handleClickDisconnectPage = async (pageId, pageName) => {
    setPageIsDisConnect(true);
    setConfirmDisConnectingPage(pageId);
    const email = localStorage.getItem("email");
    // const email = "biswasalisha44@gmail.com";
    // console.log("page-------------------------------------", page);
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER + "/api/v1/fb/disconnect-page",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pageId: pageId,
            // email: email,
          }),
          credentials: "include", // correct placement
        }
      );

      const data = await res.json();
      if (data.success) {
        //  console.log("page disconnected====", data);
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          toast.success(`${pageName} disconnected successfully!`);
          setIsPageSubscribed(true);
        }
      } else {
        toast.error(data.message || `Failed to disconnect ${pageName}`);
      }
    } catch (error) {
      toast.error(`An error occurred while disconnecting ${pageName}`);
    } finally {
      setConnectingPageId(null);
      setDisConnectingPageId(null);
      setConfirmDisConnectingPage(null);
    }
  };
  // Function to cancel delete
  const cancelDelete = () => {
    setDisConnectingPageId(null);
  };
  if (selectedPage) {
    return (
      <PostListComponent
        page={selectedPage}
        onBack={() => setSelectedPage(null)}
      />
    );
  }

  // useEffect(() => {
  //   if (pages) {
  //     setIsLoading(false);
  //   }
  // }, [pages]);

  // Delete Confirmation Modal Component
  const DeleteConfirmationModal = ({ pageId, pageName }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Disconnect</h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to disconnect {pageName.trim()}? This action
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
            onClick={() => handleClickDisconnectPage(pageId, pageName)}
            disabled={confirmDisConnectingPage === pageId}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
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
                Disconnecting...
              </>
            ) : (
              "Yes, Disconnect"
            )}
          </button>
        </div>
      </div>
    </div>
  );

  const handleRefresh = () => {
    console.log("Refreshing pages...");
    // Simulate reload
    setIsLoading2(true);

    //  setTimeout(() => setIsLoading2(false), 1000);
  };
  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Pages Management</h2>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-1.5 px-4 rounded-md shadow-sm transition"
        >
          <FiRefreshCw className="h-5 w-5" />
          Refresh
        </button>
      </div>
      {/* <button
        onClick={() => alert("Simulating Facebook authorization flow...")} // Using alert for simulation as per instructions, but would be a modal in real app
        className="mb-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 ease-in-out">
        Connect New Facebook Page
      </button> */}

      <div className="overflow-x-auto">
        {isLoading ? (
          <>
            <SkeletonTable />
          </>
        ) : (
          <>
            {pages?.length > 0 ? (
              <>
                {!selectedPage && (
                  <div>
                    {/* <h2 className="text-2xl font-bold text-gray-800 mb-6">
                      Pages Management
                    </h2> */}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {currentPages.map((page) => (
                        <div
                          key={page.pageId}
                          className={`bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 transition-all flex flex-col justify-between ${
                            page.isConnected
                              ? "cursor-pointer hover:shadow-lg hover:border-indigo-500"
                              : "opacity-80"
                          }`}
                        >
                          <div>
                            <h4
                              className={`text-lg font-bold mb-2 ${
                                page.isConnected
                                  ? "text-indigo-700"
                                  : "text-gray-500 cursor-not-allowed"
                              }`}
                              onClick={() =>
                                page.isConnected && setSelectedPage(page)
                              }
                            >
                              {page.name}
                            </h4>

                            <p className="mb-3">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                  page.isConnected
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                {page.isConnected ? "Activate" : "Not Activate"}
                              </span>
                            </p>

                            <p className="text-sm text-gray-700 mb-4">
                              <span className="font-semibold">
                                Connected By:
                              </span>{" "}
                              {page.isConnected &&
                                (page.isOwner
                                  ? "You"
                                  : `Other (${page.owner})`)}
                            </p>
                          </div>
                          {/* <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              page.isConnected
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {page.isConnected ? "Connected" : "Disconnected"}
                          </span> */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();

                              page.isConnected
                                ? setDisConnectingPageId(page.pageId)
                                : handleClickConnectPage(page);
                            }}
                            disabled={
                              disConnectingPageId === page.pageId ||
                              connectingPageId === page.pageId
                            }
                            className={`mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all disabled:opacity-60 disabled:cursor-not-allowed
                            ${
                              // Disconnecting state → Red button
                              disConnectingPageId === page.pageId
                                ? "bg-red-100 text-red-700 border border-red-700 hover:bg-red-200"
                                : // Connecting state → Blue/Green button
                                connectingPageId === page.pageId
                                ? "bg-blue-100 text-blue-700 border border-blue-700 hover:bg-blue-200"
                                : // Normal connected → Red button
                                page.isConnected
                                ? "bg-red-100 text-red-700 border border-red-700 hover:bg-red-200"
                                : // Normal not connected → Blue button
                                  "bg-blue-100 text-blue-700 border border-blue-700 hover:bg-blue-200"
                            }
                          `}
                          >
                            {(connectingPageId === page.pageId ||
                              disConnectingPageId === page.pageId) && (
                              <svg
                                className="animate-spin h-4 w-4"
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
                            )}

                            {disConnectingPageId === page.pageId
                              ? "Disconnecting..."
                              : connectingPageId === page.pageId
                              ? "Connecting..."
                              : page.isConnected
                              ? "Disconnect"
                              : "Connect"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <p className="text-gray-500 text-center pb-8 justify-center w-full">
                  No page found.
                </p>
              </>
            )}
            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-6">
                <span className="text-sm text-gray-600">
                  Showing {indexOfFirstPage + 1} to{" "}
                  {Math.min(indexOfLastPage, pages.length)} of {pages.length}{" "}
                  pages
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

        {disConnectingPageId && (
          <DeleteConfirmationModal
            pageId={disConnectingPageId}
            pageName={
              pages?.find((c) => c?.pageId === disConnectingPageId)?.name ||
              "page"
            }
          />
        )}
      </div>
    </Card>
  );
};

export default PagesManagement;
