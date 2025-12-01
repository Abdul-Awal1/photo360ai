"use client";
import React, { useEffect, useState } from "react";
import {
  UserIcon,
  Mail,
  PackageSearch,
  Activity,
  Eye,
  X,
  Pencil,
  AlertTriangle,
  Search,
  Users,
  DollarSign,
  Bot,
  Timer,
  BarChart3,
  FileText,
  Layers,
  MonitorSmartphone,
  Package,
} from "lucide-react";
import UserTableSkeleton from "@/components/Dashboard/Loader/UserTableSkeleton";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import PageListSuperAdminComponent from "./PageListSuperAdminComponent";
import ReactPaginate from "react-paginate";
interface User {
  id: string;
  name: string;
  email: string;
  package: string;
  status: string;
}

// const initialUsers: User[] = [
//   {
//     id: "user1",
//     name: "Alice Admin",
//     email: "alice@example.com",
//     package: "Enterprise",
//     status: "Active",
//   },
//   {
//     id: "user2",
//     name: "Bob Editor",
//     email: "bob@example.com",
//     package: "Pro",
//     status: "Active",
//   },
//   {
//     id: "user3",
//     name: "Charlie Viewer",
//     email: "charlie@example.com",
//     package: "Basic",
//     status: "Inactive",
//   },
// ];

const UserManagement: React.FC = () => {
  // const [users, setUsers] = useState<User[]>(initialUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [initialUserList, setInitialUserList] = useState([]);

  const handleViewUser = (userId: string) => {
    const user = initialUserList.find((u) => u._id === userId);
    setSelectedUser(user || null);
    setIsViewModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setSelectedUser(null);
  };
  //serach fuction start
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState("");
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    const search = e.target.value;
    setFilteredUsers(
      initialUserList.filter((user) => {
        const term = search.toLowerCase().trim();
        return (
          user.name?.toLowerCase().includes(term) ||
          user.email?.toLowerCase().includes(term)
        );
      })
    );
    setCurrentPage(1);
  };

  const handleCross = () => {
    setSearchTerm("");

    setFilteredUsers(initialUserList);
    setCurrentPage(1);
  };
  //   const filteredUsers = initialUserList.filter(
  //   (user) =>
  //     user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //     user.email.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  // search function end
  useEffect(() => {
    getUserList();
  }, []);

  const getUserList = async () => {
    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users`
    );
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
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("User List", data);
      // setInitialUserList(data?.data);
      setInitialUserList(data);
      setFilteredUsers(data);
      setIsLoading(false);
      setCurrentPage(1);
    } catch (error) {
      setIsLoading(false);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };

  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const handleConfirmStatusChange = async () => {
    if (!selectedUser) return;

    setIsUpdatingStatus(true);

    try {
      const url = new URL(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/update-status`
      );

      const response = await fetch(url.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId: selectedUser._id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update status.");
      }

      const data = await response.json();

      if (data.success) {
        // Update local state
        setInitialUserList((prev) =>
          prev.map((user) =>
            user._id === selectedUser._id
              ? { ...user, isActive: !user.isActive }
              : user
          )
        );
        toast.success(data.message || "User status successfully updated!");
        handleCloseModals?.();
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating user status:", error);
      toast.error(error?.message || "An unexpected error occurred.");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Pagination State and Logic
  const [currentPage, setCurrentPage] = useState(1); // Current page number
  const userPerPage = 10; // Number of posts to display per page
  const totalPages = Math.ceil(filteredUsers.length / userPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstPost = indexOfLastUser - userPerPage;
  const currentPosts = filteredUsers.slice(indexOfFirstPost, indexOfLastUser); // Posts for the current page
  // Function to navigate to a specific page
  const handlePageClick = (data) => {
    setCurrentPage(data.selected + 1);
  };

  interface StatusChangeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    user: { name: string; isActive: boolean } | null;
    isLoading: boolean;
  }

  const StatusChangeModal: React.FC<StatusChangeModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    user,
    isLoading,
  }) => {
    if (!isOpen || !user) return null;

    const isActivating = !user.isActive;
    const actionText = isActivating ? "activate" : "deactivate";
    const buttonClass = isActivating
      ? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
      : "bg-red-600 hover:bg-red-700 focus:ring-red-500";
    const buttonText = isActivating ? "Yes, Activate" : "Yes, Deactivate";

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity">
        <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Confirm Status Change
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex items-start text-gray-600 mb-6">
            <AlertTriangle className="w-10 h-10 mr-4 text-yellow-500" />
            <p>
              Are you sure you want to <strong>{actionText}</strong> the account
              for <strong>{user.name}</strong>?
            </p>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isLoading}
              className={`px-4 py-2 text-sm font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center ${buttonClass}`}
            >
              {isLoading ? (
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
                  Updating...
                </>
              ) : (
                buttonText
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };
  // --- End of Modal Component ---

  const handleEditUser = (userId: string) => {
    const user = initialUserList.find((u) => u._id === userId);
    setSelectedUser(user || null);
    setIsEditModalOpen(true);
  };

  const [selectedEmail, setSelectedEmail] = useState(null);
  const [selectedName, setSelectedName] = useState(null);

  if (selectedEmail) {
    return (
      <PageListSuperAdminComponent
        email={selectedEmail}
        name={selectedName}
        onBack={() => setSelectedEmail(null)}
      />
    );
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
      />
      <div className="p-6 bg-white rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              User Management
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative max-w-md w-full md:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => handleSearch(e)}
              className="block w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg bg-white text-sm placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm"
            />
            {searchTerm && (
              <button
                onClick={() => handleCross()}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <X className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors" />
              </button>
            )}
          </div>
        </div>
        {searchTerm && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700">
              <span className="font-medium">{filteredUsers.length}</span> user
              {filteredUsers.length !== 1 ? "s" : ""} found
              {filteredUsers.length > 0
                ? ` matching "${searchTerm}"`
                : ` for "${searchTerm}"`}
            </p>
          </div>
        )}
        {isLoading ? (
          <>
            <UserTableSkeleton />
          </>
        ) : (
          <>
            {" "}
            {filteredUsers.length > 0 ? (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full bg-white rounded-lg shadow-sm">
                    <thead className="bg-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                          Name
                        </th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                          Email
                        </th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                          Status
                        </th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                          Package Name
                        </th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                          Remaining/Total Comments
                        </th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                          Subscription Expiry Date
                        </th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentPosts.map((data) => (
                        <tr
                          key={data._id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="py-3 px-4 text-sm text-gray-800">
                            <button
                              onClick={() => {
                                setSelectedEmail(data.email);
                                setSelectedName(data.name);
                              }}
                              className="text-indigo-600 hover:underline font-semibold text-left"
                            >
                              {data.name ?? data.email}
                              {/* {data.email} */}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-800">
                            {data.email}
                          </td>
                          <td className="py-3 px-4 text-sm">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                data.isActive === true
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {data.isActive === true ? "Active" : "Not Active"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-800">
                            {data.subscriptionPlan?.packageName}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-800">
                            {data.commentsPerPage}/
                            {data.subscriptionPlan?.noOfAutoReply}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-800">
                            {new Date(data.expiryDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </td>

                          <td className="py-3 px-4 text-sm space-y-2 md:space-y-0 md:space-x-2 md:flex">
                            <button
                              onClick={() => handleViewUser(data._id)}
                              className="flex items-center justify-center w-full md:w-auto bg-sky-100 text-sky-700 hover:bg-sky-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                            >
                              <Eye className="w-4 h-4 mr-1" /> View
                            </button>
                            <button
                              onClick={() => handleEditUser(data._id)}
                              className="flex items-center justify-center w-full md:w-auto bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                            >
                              <Pencil className="w-4 h-4 mr-1" /> Status Change
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <>
                    {/* View Modal */}

                    {isViewModalOpen && selectedUser && (
                      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 p-4">
                        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md relative">
                          <button
                            onClick={handleCloseModals}
                            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-5 h-5" />
                          </button>

                          <div className="flex items-center gap-2 mb-6 border-b pb-4">
                            <Eye className="w-6 h-6 text-indigo-600" />
                            <h3 className="text-xl font-semibold text-gray-800">
                              User Information
                            </h3>
                          </div>

                          <div className="space-y-4 text-sm text-gray-700">
                            <div className="flex items-center gap-3">
                              <UserIcon className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Name:</span>
                              <span>{selectedUser.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Mail className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Email:</span>
                              <span>{selectedUser.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <PackageSearch className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Expiry Date:</span>
                              <span>
                                {new Date(
                                  selectedUser.expiryDate
                                ).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Package className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Package Name:</span>
                              <span>
                                {selectedUser.subscriptionPlan?.packageName}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <DollarSign className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Package Price:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.price}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Bot className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Number of AutoReply:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.noOfAutoReply}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Timer className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Response Time:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.responseTime}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <AlertTriangle className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Negative Feedback:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan
                                  ?.isNegativeFeedback === true
                                  ? "Yes"
                                  : selectedUser.subscriptionPlan
                                      ?.isNegativeFeedback === false
                                  ? "No"
                                  : "N/A"}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <BarChart3 className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Analytical Dashboard:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan
                                  ?.isAnalyticsDashboard === true
                                  ? "Yes"
                                  : selectedUser.subscriptionPlan
                                      ?.isAnalyticsDashboard === false
                                  ? "No"
                                  : "N/A"}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <FileText className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Report:</span>
                              <span>
                                {selectedUser.subscriptionPlan?.isReport ===
                                true
                                  ? "Yes"
                                  : selectedUser.subscriptionPlan?.isReport ===
                                    false
                                  ? "No"
                                  : "N/A"}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Users className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Multiple Admin:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.isMultiAdmin ===
                                true
                                  ? "Yes"
                                  : selectedUser.subscriptionPlan
                                      ?.isMultiAdmin === false
                                  ? "No"
                                  : "N/A"}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <MonitorSmartphone className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Multiple Platform:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan
                                  ?.isMultiPlatform === true
                                  ? "Yes"
                                  : selectedUser.subscriptionPlan
                                      ?.isMultiPlatform === false
                                  ? "No"
                                  : "N/A"}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Layers className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Maximum Pages:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.maxPages}
                              </span>
                            </div>

                            {/* <div className="flex items-center gap-3">
                              <Activity className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Status:</span>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  selectedUser.status === "active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {selectedUser.status}
                              </span>
                            </div> */}
                            {/* <div className="flex items-center gap-3">
                              <Mail className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Total Pages:</span>
                              <span>
                                {selectedUser.subscriptionPlan?.maxPages}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Mail className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Total Connected Pages:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.maxPages}
                              </span>
                            </div> */}
                          </div>

                          <div className="flex justify-end mt-6">
                            <button
                              onClick={handleCloseModals}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded shadow"
                            >
                              Close
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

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
                  </>
                </div>
              </>
            ) : (
              <>
                <p className="text-gray-500 text-center py-8">No User found.</p>
              </>
            )}
          </>
        )}
        {/* Edit Status Modal */}
        <StatusChangeModal
          isOpen={isEditModalOpen}
          onClose={handleCloseModals}
          onConfirm={handleConfirmStatusChange}
          user={selectedUser}
          isLoading={isUpdatingStatus}
        />
      </div>
    </>
  );
};

export default UserManagement;
