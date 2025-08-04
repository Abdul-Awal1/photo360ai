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
} from "lucide-react";
import UserTableSkeleton from "@/components/Dashboard/Loader/UserTableSkeleton";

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

  const handleEditUser = (userId: string) => {
    const user = initialUserList.find((u) => u._id === userId);
    setSelectedUser(user || null);
    setIsEditModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setSelectedUser(null);
  };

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
        // No body in GET requests
      });

      if (!response.ok) {
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("User List", data);
      // setInitialUserList(data?.data);
      setInitialUserList(data);
      setIsLoading(false);
      setCurrentPage(1);
    } catch (error) {
      setIsLoading(false);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };
  // Pagination State and Logic
  const [currentPage, setCurrentPage] = useState(1); // Current page number
  const userPerPage = 10; // Number of posts to display per page
  const totalPages = Math.ceil(initialUserList.length / userPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstPost = indexOfLastUser - userPerPage;
  const currentPosts = initialUserList.slice(indexOfFirstPost, indexOfLastUser); // Posts for the current page
  // Function to navigate to a specific page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  return (
    <>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          User Management
        </h2>
        {isLoading ? (
          <>
            <UserTableSkeleton />
          </>
        ) : (
          <>
            {" "}
            {initialUserList.length > 0 ? (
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
                            {data.name}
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
                              <Mail className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">Package Name:</span>
                              <span>
                                {selectedUser.subscriptionPlan?.packageName}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Mail className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Package Price:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.price}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Mail className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Number of AutoReply:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.noOfAutoReply}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Mail className="w-5 h-5 text-indigo-500" />
                              <span className="font-medium">
                                Response Time:
                              </span>
                              <span>
                                {selectedUser.subscriptionPlan?.responseTime}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Mail className="w-5 h-5 text-indigo-500" />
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
                              <Mail className="w-5 h-5 text-indigo-500" />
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
                              <Mail className="w-5 h-5 text-indigo-500" />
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
                              <Mail className="w-5 h-5 text-indigo-500" />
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
                              <Mail className="w-5 h-5 text-indigo-500" />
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
                              <Mail className="w-5 h-5 text-indigo-500" />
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

                    {/* Edit Modal */}
                    {isEditModalOpen && selectedUser && (
                      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
                        <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
                          <h3 className="text-lg font-bold mb-4">Edit User</h3>
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              setUsers(
                                users.map((u) =>
                                  u.id === selectedUser.id ? selectedUser : u
                                )
                              );
                              handleCloseModals();
                            }}
                            className="space-y-4"
                          >
                            <div>
                              <label className="block text-sm font-medium text-gray-700">
                                Name
                              </label>
                              <input
                                type="text"
                                value={selectedUser.name}
                                onChange={(e) =>
                                  setSelectedUser({
                                    ...selectedUser,
                                    name: e.target.value,
                                  })
                                }
                                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700">
                                Email
                              </label>
                              <input
                                type="email"
                                value={selectedUser.email}
                                onChange={(e) =>
                                  setSelectedUser({
                                    ...selectedUser,
                                    email: e.target.value,
                                  })
                                }
                                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700">
                                Package
                              </label>
                              <select
                                value={selectedUser.package}
                                onChange={(e) =>
                                  setSelectedUser({
                                    ...selectedUser,
                                    package: e.target.value,
                                  })
                                }
                                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                              >
                                <option value="Basic">Basic</option>
                                <option value="Pro">Pro</option>
                                <option value="Enterprise">Enterprise</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700">
                                Status
                              </label>
                              <select
                                value={selectedUser.status}
                                onChange={(e) =>
                                  setSelectedUser({
                                    ...selectedUser,
                                    status: e.target.value,
                                  })
                                }
                                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                              >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                              </select>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                              <button
                                type="button"
                                onClick={handleCloseModals}
                                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                              >
                                Save
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    {/* Pagination Controls */}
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
      </div>
    </>
  );
};

export default UserManagement;
