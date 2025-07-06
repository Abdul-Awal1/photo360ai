"use client";
import React, { useState } from "react";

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
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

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

  const handleDeleteUser = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    setSelectedUser(user || null);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedUser) {
      setUsers(users.filter((user) => user.id !== selectedUser.id));
      handleCloseModals();
    }
  };

  const handleCloseModals = () => {
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Management</h2>
      <button className="mb-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md">
        Add New User
      </button>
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
                <td className="py-3 px-4 text-sm space-x-2">
                  <button
                    onClick={() => handleViewUser(user.id)}
                    className="bg-sky-100 text-sky-700 hover:bg-sky-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleEditUser(user.id)}
                    className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                  >
                    Edit
                  </button>
                  {/* <button
                    onClick={() => handleDeleteUser(user.id)}
                    className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                  >
                    Delete
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {isViewModalOpen && selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              User Details
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600 font-medium">Name:</span>
                <span className="text-gray-900">{selectedUser.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-medium">Email:</span>
                <span className="text-gray-900">{selectedUser.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-medium">Package:</span>
                <span className="text-gray-900">{selectedUser.package}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-medium">Status:</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedUser.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {selectedUser.status}
                </span>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={handleCloseModals}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-4 py-2 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {/* {isDeleteModalOpen && selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h3 className="text-lg font-bold mb-4 text-red-600">
              Confirm Delete
            </h3>
            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedUser.name}</strong>?
            </p>
            <div className="flex justify-end space-x-2 mt-6">
              <button
                onClick={handleCloseModals}
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )} */}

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
