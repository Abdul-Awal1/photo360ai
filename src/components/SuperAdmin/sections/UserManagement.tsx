// src/components/sections/UserManagement.tsx
"use client";
import React, { useEffect, useState } from "react";
import Card from "../ui/Card";
import Table from "../ui/Table";

interface User {
  id: string;
  name: string;
  email: string;
  package: string;
  status: string;
}

interface UserManagementProps {
  users?: User[];
  setUsers?: React.Dispatch<React.SetStateAction<User[]>>;
}

const defaultUsers: User[] = [
  {
    id: "user1",
    name: "Alice Johnson",
    email: "alice@example.com",
    package: "Basic",
    status: "Active",
  },
  {
    id: "user2",
    name: "Bob Smith",
    email: "bob@example.com",
    package: "Premium",
    status: "Inactive",
  },
];

const UserManagement: React.FC<UserManagementProps> = ({ users, setUsers }) => {
  const [localUsers, setLocalUsers] = useState<User[]>(users ?? defaultUsers);

  const updateUsers = (updater: (prev: User[]) => User[]) => {
    if (setUsers) {
      setUsers(updater);
    } else {
      setLocalUsers(updater);
    }
  };

  const currentUsers = users ?? localUsers;

  const handleAddUser = () => {
    const newUser: User = {
      id: `user${Date.now()}`,
      name: `New User ${currentUsers.length + 1}`,
      email: `newuser${currentUsers.length + 1}@example.com`,
      package: "Standard",
      status: "Active",
    };
    updateUsers((prev) => [...prev, newUser]);
    alert("Mock: User added!");
  };

  const handleViewUser = (id: string) => {
    const user = currentUsers.find((u) => u.id === id);
    if (user) {
      alert(
        `Viewing user:\n\nName: ${user.name}\nEmail: ${user.email}\nPackage: ${user.package}`
      );
    }
  };

  const handleEditUser = (id: string) => {
    alert(`Mock: Edit user ${id}`);
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Management</h2>
      <button
        onClick={handleAddUser}
        className="mb-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md"
      >
        Add New User
      </button>
      <Table headers={["Name", "Email", "Status", "Package", "Actions"]}>
        {currentUsers.map((user) => (
          <tr key={user.id} className="border-b hover:bg-gray-50">
            <td className="py-3 px-4 text-sm text-gray-800">{user.name}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{user.email}</td>
            <td className="py-3 px-4 text-sm text-gray-800">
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
            <td className="py-3 px-4 text-sm text-gray-800">{user.package}</td>{" "}
            {/* <-- ADD THIS LINE */}
            <td className="py-3 px-4 text-sm space-x-2">
              <button
                onClick={() => handleViewUser(user.id)}
                className="text-blue-600 hover:text-blue-800"
              >
                View
              </button>
              <button
                onClick={() => handleEditUser(user.id)}
                className="text-indigo-600 hover:text-indigo-900"
              >
                Edit
              </button>
            </td>
          </tr>
        ))}
      </Table>
    </Card>
  );
};

export default UserManagement;
