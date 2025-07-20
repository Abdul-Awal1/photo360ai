"use client";
import React, { useState } from "react";
import {
  UserIcon,
  Mail,
  PackageSearch,
  Activity,
  Eye,
  X,
  Pencil,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  package: string;
  status: string;
}

const initialUsers: User[] = [
  {
    id: "user1",
    name: "Alice Admin",
    email: "alice@example.com",
    package: "Enterprise",
    status: "Active",
  },
  {
    id: "user2",
    name: "Bob Editor",
    email: "bob@example.com",
    package: "Pro",
    status: "Active",
  },
  {
    id: "user3",
    name: "Charlie Viewer",
    email: "charlie@example.com",
    package: "Basic",
    status: "Inactive",
  },
];

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleViewUser = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    setSelectedUser(user || null);
    setIsViewModalOpen(true);
  };

  const handleEditUser = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    setSelectedUser(user || null);
    setIsEditModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Management</h2>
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
                Package
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-sm text-gray-800">{user.name}</td>
                <td className="py-3 px-4 text-sm text-gray-800">
                  {user.email}
                </td>
                <td className="py-3 px-4 text-sm">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-800">
                  {user.package}
                </td>
                <td className="py-3 px-4 text-sm space-y-2 md:space-y-0 md:space-x-2 md:flex">
                  <button
                    onClick={() => handleViewUser(user.id)}
                    className="flex items-center justify-center w-full md:w-auto bg-sky-100 text-sky-700 hover:bg-sky-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                  >
                    <Eye className="w-4 h-4 mr-1" /> View
                  </button>
                  <button
                    onClick={() => handleEditUser(user.id)}
                    className="flex items-center justify-center w-full md:w-auto bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                  >
                    <Pencil className="w-4 h-4 mr-1" /> Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
                <span className="font-medium">Package:</span>
                <span>{selectedUser.package}</span>
              </div>
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-indigo-500" />
                <span className="font-medium">Status:</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    selectedUser.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {selectedUser.status}
                </span>
              </div>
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
                    setSelectedUser({ ...selectedUser, name: e.target.value })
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
                    setSelectedUser({ ...selectedUser, email: e.target.value })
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
                    setSelectedUser({ ...selectedUser, status: e.target.value })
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
    </div>
  );
};

export default UserManagement;
