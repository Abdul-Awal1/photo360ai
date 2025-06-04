// src/components/sections/UserManagement.tsx
"use client";
import React from 'react';
import Card from '../ui/Card';
import Table from '../ui/Table';
// import Card from '../../ui/Card';
// import Table from '../../ui/Table';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
}

interface UserManagementProps {
  users?: User[];
  setUsers?: React.Dispatch<React.SetStateAction<User[]>>;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, setUsers }) => {
  const handleAddUser = () => {
    const newUser: User = {
      id: `user${Date.now()}`,
      name: `New User ${users.length + 1}`,
      email: `newuser${users.length + 1}@example.com`,
      role: 'Viewer',
      status: 'Active',
      lastLogin: new Date().toISOString(),
    };
    setUsers(prev => [...prev, newUser]);
    alert('Mock: User added!');
  };
  const handleEditUser = (id: string) => alert(`Mock: Edit user ${id}`);
  const handleDeleteUser = (id: string) => {
    if (window.confirm(`Are you sure you want to delete user ${id}?`)) {
      setUsers(prev => prev.filter(user => user.id !== id));
      alert(`Mock: User ${id} deleted.`);
    }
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
      <Table headers={['Name', 'Email', 'Role', 'Status', 'Last Login', 'Actions']}>
        {/* {users.map(user => (
          <tr key={user.id} className="border-b hover:bg-gray-50">
            <td className="py-3 px-4 text-sm text-gray-800">{user.name}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{user.email}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{user.role}</td>
            <td className="py-3 px-4 text-sm">
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{user.status}</span>
            </td>
            <td className="py-3 px-4 text-sm text-gray-800">{new Date(user.lastLogin).toLocaleDateString()}</td>
            <td className="py-3 px-4 text-sm">
              <button onClick={() => handleEditUser(user.id)} className="text-indigo-600 hover:text-indigo-900 mr-2">Edit</button>
              <button onClick={() => handleDeleteUser(user.id)} className="text-red-600 hover:text-red-900">Delete</button>
            </td>
          </tr>
        ))} */}
      </Table>
    </Card>
  );
};

export default UserManagement;