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
                <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Page Name
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                AI Auto-Replies
              </th> */}
                      {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Negative Detection
              </th> */}
                      {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Last Sync
              </th> */}
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Connected By
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Click Here
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentPages?.map((page) => (
                      <tr
                        key={page.id}
                        className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4 text-sm text-gray-800">
                          {page.isConnected ? (
                            <button
                              onClick={() => setSelectedPage(page)}
                              className="text-indigo-600 hover:underline font-semibold text-left"
                            >
                              {page.name}
                            </button>
                          ) : (
                            <div className="relative group cursor-not-allowed inline-block">
                              <span className="text-gray-500 font-semibold">
                                {page.name}
                              </span>
                              <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 hidden group-hover:block bg-slate-700 text-white text-xs rounded px-2 py-1 shadow-lg z-10 whitespace-nowrap">
                                Not Connected
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-800">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              page.isConnected
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {page.isConnected ? "Activate" : "Not Activate"}
                          </span>
                        </td>
                        {/* <td className="py-3 px-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={page.aiEnabled}
                      // onChange={() =>
                      //   setPages(
                      //     pages.map((p) =>
                      //       p.id === page.id
                      //         ? { ...p, aiEnabled: !p.aiEnabled }
                      //         : p
                      //     )
                      //   )
                      // }
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </td> */}
                        {/* <td className="py-3 px-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={page.negativeDetection}
                      // onChange={() =>
                      //   setPages(
                      //     pages.map((p) =>
                      //       p.id === page.id
                      //         ? {
                      //             ...p,
                      //             negativeDetection: !p.negativeDetection,
                      //           }
                      //         : p
                      //     )
                      //   )
                      // }
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </td> */}
                        {/* <td className="py-3 px-4 text-sm text-gray-800">
                  {page.lastSync}
                </td> */}

                        <td className="py-3 px-4 text-sm text-gray-800">
                          <span className="font-semibold">
                            {page.isOwner === true ? <>You</> : <>Other</>}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          {/* <button
                    onClick={() =>
                      alert(`Viewing activity log for ${page.name}`)
                    }
                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                  >
                    Logs
                  </button> */}
                          {/* <button
                    onClick={() =>
                      alert(`Editing AI settings for ${page.name}`)
                    }
                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                  >
                    Edit AI
                  </button> */}
                          <button
                            onClick={() =>
                              page.isConnected
                                ? setDisConnectingPageId(page.pageId)
                                : handleClickConnectPage(page)
                            }
                            className="flex items-center hover:text-green-900 px-6 py-2 rounded-full border border-green-700 bg-green-100 text-green-800 hover:bg-green-200 hover:shadow-md active:scale-95 transition disabled:opacity-60 disabled:cursor-not-allowed"
                            disabled={
                              disConnectingPageId === page.pageId ||
                              connectingPageId === page.pageId
                            }
                          >
                            {connectingPageId === page.pageId ||
                            disConnectingPageId === page.pageId ? (
                              <>
                                <svg
                                  className="animate-spin -ml-1 mr-2 h-5 w-5 text-green-700"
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
                              </>
                            ) : (
                              <></>
                            )}
                            {disConnectingPageId === page.pageId
                              ? "Disconnecting... "
                              : connectingPageId === page.pageId
                              ? "Connecting... "
                              : page.isConnected
                              ? "Disconnect"
                              : "Connect"}{" "}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
