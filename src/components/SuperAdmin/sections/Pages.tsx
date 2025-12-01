"use client";
import SkeletonPagesSuperAdmin from "@/components/Dashboard/Loader/SkeletonPagesSuperAdmin";
import { Search, Users, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { RiPagesLine } from "react-icons/ri";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReactPaginate from "react-paginate";
const Pages = () => {
  const [pages, setPages] = useState([]);
  const [confirmDisConnectingPage, setConfirmDisConnectingPage] = useState<
    string | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  const getPageLists = async () => {
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/get-pages-by-superadmin`
    );
    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (!response.ok) {
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.status === 410) {
        localStorage.clear();
        window.location.replace("/auth/signin");
      } else {
        setPages(data.data.pageList || []);
        setFilteredUsers(data.data.pageList || []);

        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.error("Error fetching pages:", error);
    }
  };

  useEffect(() => {
    getPageLists();
  }, []);

  const updatePageStatus = async (pageId: string) => {
    setIsUpdating(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/update-page-status-by-superadmin`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ pageId }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setPages((prevPages) =>
          prevPages.map((page) =>
            page.pageId === pageId
              ? { ...page, isActive: data.page.isActive }
              : page
          )
        );

        if (data.page.isActive) {
          // toast.success("Page enabled successfully!");
          toast.success(`${data.page.name} Page enabled successfully!`);
        } else {
          toast.success(`${data.page.name}Page disabled successfully!`);
        }
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch (err) {
      toast.error("Something went wrong!");
      console.error(err);
    } finally {
      setIsUpdating(false);
      setConfirmDisConnectingPage(null);
    }
  };

  const DeleteConfirmationModal = ({ pageId, pageName }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Disable Page
        </h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to disable{" "}
          <span className="font-semibold">{pageName.trim()}</span>?
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={() => setConfirmDisConnectingPage(null)}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={() => updatePageStatus(pageId, false)}
            disabled={isUpdating}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 disabled:opacity-50 flex items-center"
          >
            {isUpdating ? (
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
                Disabling...
              </>
            ) : (
              "Yes, Disable"
            )}
          </button>
        </div>
      </div>
    </div>
  );
  //search start
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const search = e.target.value;
    setSearchTerm(search);

    setFilteredUsers(
      pages.filter((page) => {
        const term = search.toLowerCase().trim();
        return (
          page.name?.toLowerCase().includes(term) ||
          page.owner?.toLowerCase().includes(term)
        );
      })
    );

    setCurrentPage(1);
  };
  const handleCross = () => {
    setSearchTerm("");

    setFilteredUsers(pages);
    setCurrentPage(1);
  };
  //search end
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 10;
  const totalPages = Math.ceil(filteredUsers.length / userPerPage);
  const currentPosts = filteredUsers.slice(
    (currentPage - 1) * userPerPage,
    currentPage * userPerPage
  );
  // NEW: Function to handle page change event from react-paginate (uses 0-based index)
  const handlePageClick = (data: { selected: number }) => {
    // Convert 0-based index to 1-based page number
    setCurrentPage(data.selected + 1);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* <h2 className="text-2xl font-bold text-gray-800 mb-6">Pages</h2> */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <RiPagesLine className="w-6 h-6 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Pages</h2>
        </div>

        {/* Search Input */}
        <div className="relative max-w-lg w-full md:w-auto">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by page name or page owner..."
            value={searchTerm}
            onChange={(e) => handleSearch(e)}
            className="block w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg bg-white text-sm placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm"
          />
          {searchTerm && (
            <button
              onClick={() => handleCross()}
              className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
            >
              <X className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer" />
            </button>
          )}
        </div>
      </div>
      {searchTerm && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-700">
            <span className="font-medium">{filteredUsers.length}</span> page
            {filteredUsers.length !== 1 ? "s" : ""} found
            {filteredUsers.length > 0
              ? ` matching "${searchTerm}"`
              : ` for "${searchTerm}"`}
          </p>
        </div>
      )}
      {isLoading ? (
        <SkeletonPagesSuperAdmin />
      ) : filteredUsers.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                    Page Name
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                    Owner
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                    Status
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentPosts.map((page) => (
                  <tr
                    key={page.pageId}
                    className="border-b border-gray-200 hover:bg-gray-50"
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
                          page.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {page.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {page.isActive ? (
                        <button
                          onClick={() =>
                            setConfirmDisConnectingPage(page.pageId)
                          }
                          className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 rounded-lg bg-red-100 hover:bg-red-200"
                        >
                          Disable
                        </button>
                      ) : (
                        <button
                          onClick={() => updatePageStatus(page.pageId, true)}
                          disabled={isUpdating}
                          className="text-green-600 hover:text-green-800 text-sm font-medium px-3 py-1 rounded-lg bg-green-100 hover:bg-green-200 disabled:opacity-50"
                        >
                          {isUpdating ? "Enabling..." : "Enable"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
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
                  activeLinkClassName={"bg-blue-600 text-white border-blue-600"}
                />
              </div>
            )}
          </div>
        </>
      ) : (
        <p className="text-gray-500 text-center py-8">No Page found.</p>
      )}

      <ToastContainer />

      {confirmDisConnectingPage && (
        <DeleteConfirmationModal
          pageId={confirmDisConnectingPage}
          pageName={
            pages.find((p) => p.pageId === confirmDisConnectingPage)?.name ||
            "page"
          }
        />
      )}
    </div>
  );
};

export default Pages;
