"use client";
import React, { useEffect, useState } from "react";
import { FiRefreshCw } from "react-icons/fi";
import SkeletonTable from "@/components/Dashboard/Loader/SkeletonTable";
import PostViewSuperAdminModal from "./PostViewSuperAdminModal";
import PostListSuperAdminComponent from "./PostListSuperAdminComponent";
import { Eye } from "lucide-react";
import AdditionalInfoPost from "@/components/Dashboard/Common/AdditionalInfoPost";
import AdditionalInfoPageModal from "@/components/Dashboard/Common/AdditionalInfoPage";

interface PageData {
  email: String;
  name: String;

  onBack: () => void;
}

const PageListSuperAdminComponent: React.FC<PageData> = ({
  email,
  name,
  onBack,
}) => {
  const [pages, setPages] = useState([]);
  const [selectedPage, setSelectedPage] = useState(null);
  const [selectedPageForView, setSelectedPageForView] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);
  const [selectedPostForComments, setSelectedPostForComments] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagesPerPage] = useState(5); // Number of pages per page
  const [isLoading, setIsLoading] = useState(true);
  const [isLoading2, setIsLoading2] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  // Filter posts for the current page
  // const pagePosts = Array.isArray(posts)
  //   ? posts.filter((p) => p.pageId === page?.pageId)
  //   : [];

  const indexOfLastPage = currentPage * pagesPerPage;
  const indexOfFirstPage = indexOfLastPage - pagesPerPage;
  const currentPages = pages.slice(indexOfFirstPage, indexOfLastPage);
  const totalPages = Math.ceil(pages.length / pagesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const getPageListsByUserEmail = async (email) => {
    setIsLoading(true);
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/get-all-pages-of-an-user-by-superadmin`
    );
    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // correct placement

        body: JSON.stringify({
          email: email,
        }),
      });

      if (!response.ok) {
        setIsLoading2(false);
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("pages............", data.pages);
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setPages(data?.pages); // Uncomment if needed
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
    if (email) {
      getPageListsByUserEmail(email);
    }
  }, [email]);

  const handleRefresh = () => {
    // console.log("Refreshing pages...");
    // Simulate reload
    setIsLoading2(true);
    // setTimeout(() => setIsLoading2(false), 1000);
  };
  useEffect(() => {
    // const email = localStorage.getItem("email");
    if (isLoading2) {
      getPageListsByUserEmail(email);
    }
  }, [isLoading2]);
  if (selectedPage) {
    return (
      <PostListSuperAdminComponent
        page={selectedPage}
        onBack={() => setSelectedPage(null)}
      />
    );
  }

  const handleCloseModal = () => {
    setSelectedPage(null);
    setIsModalOpen(false);
  };

  const handleView = (page) => {
    // const user = pages.find((u) => u._id === userId);
    // console.log("Open Modal for view ");
    setSelectedPageForView(page);
    setIsModalOpen(true);
  };

  // const handleOpenAdditionalInfo = () => {
  //   setIsInfoModalOpen(true);
  // };
  return (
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
          Back to All Users
        </button>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Manage Page for: <span className="text-indigo-600">{name}</span>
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
            Provide Additional Page Information
          </button>
          <p className="text-xs text-gray-500 mt-2">
            Give some additional information about your business or manage this
            post where you can hide this information from the facebook or the
            user. which will reply with using the reply master ai like this.
          </p>
        </div> */}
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
                          Connected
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
                          Owner/Connected By
                        </th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pages?.map((page) => (
                        <tr
                          key={page._id}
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
                              {page.isConnected ? "Connected" : "Not Connected"}
                            </span>
                          </td>

                          <td className="py-3 px-4 text-sm text-gray-800">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                page.isActive
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {page.isActive ? "Active" : "Deactive"}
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
                          {/* <td className="py-3 px-4 text-sm">
                                
                                <button
                                  onClick={() =>
                                    page.isConnected
                                      ? setDisConnectingPageId(page.pageId)
                                      : handleClickConnectPage(page)
                                  }
                                  className="text-green-800 hover:text-green-900 flex "
                                  disabled={
                                    disConnectingPageId === page.pageId ||
                                    connectingPageId === page.pageId
                                  }>
                                  {connectingPageId === page.pageId ||
                                  disConnectingPageId === page.pageId ? (
                                    <>
                                      <svg
                                        className="animate-spin -ml-1 mr-2 h-5 w-5 text-green-800"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24">
                                        <circle
                                          className="opacity-25"
                                          cx="12"
                                          cy="12"
                                          r="10"
                                          stroke="currentColor"
                                          strokeWidth="4"></circle>
                                        <path
                                          className="opacity-75"
                                          fill="currentColor"
                                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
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
                              </td> */}
                          <td className="py-3 px-4 text-sm text-gray-800">
                            <span className="font-semibold">
                              {page.isConnected === true ? (
                                <>{page.showConnectedBy}</>
                              ) : (
                                <>{page.owner}</>
                              )}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-sm space-y-2 md:space-y-0 md:space-x-2 md:flex">
                            <button
                              onClick={() => handleView(page)}
                              className="flex items-center justify-center w-full md:w-auto bg-sky-100 text-sky-700 hover:bg-sky-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                            >
                              <Eye className="w-4 h-4 mr-1" /> View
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
            </>
          )}
        </div>
        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-6">
            <span className="text-sm text-gray-600">
              Showing {indexOfFirstPage + 1} to{" "}
              {Math.min(indexOfLastPage, pages.length)} of {pages.length} pages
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
        <PostViewSuperAdminModal
          post={viewingPost}
          onClose={() => setViewingPost(null)}
        />
        <>
          {isModalOpen && selectedPageForView && (
            <div className="fixed inset-0 z-50 p-6 flex items-center justify-center bg-black bg-opacity-40 ">
              <div className="bg-white rounded-xl shadow-xl  w-full mx-4 animate-fadeIn relative max-w-4xl max-h-[90vh] flex flex-col transition-transform duration-300 overflow-y-auto flex-grow">
                <button
                  onClick={handleCloseModal}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {selectedPageForView.name}
                  </h3>

                  {/* {selectedBlog?.photo && (
                        <Image
                          src={`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/uploads/${selectedBlog?.photo}`}
                          className="w-full rounded-md mb-4 object-cover max-h-64"
                          width={800}
                          height={800}
                          alt={selectedBlog.title}
                        />
                      )} */}

                  <div className="flex justify-between text-sm text-gray-500 mb-3">
                    <span>By: {selectedPageForView.owner}</span>
                    <span>
                      Date:{" "}
                      {new Date().toLocaleString(undefined, {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>

                  <p className="text-gray-700 text-sm whitespace-pre-line">
                    {selectedPageForView?.description?.trim()
                      ? selectedPageForView.description
                      : "N/A"}
                  </p>

                  <div className="mt-6 text-right">
                    <button
                      onClick={handleCloseModal}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm rounded-md"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
        {/* {isInfoModalOpen && (
          <AdditionalInfoPageModal
            onClose={() => setIsInfoModalOpen(false)}
            // post={post}
          />
        )} */}
      </div>
    </>
  );
};

export default PageListSuperAdminComponent;
