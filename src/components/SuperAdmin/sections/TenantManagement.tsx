// src/components/sections/TenantManagement.tsx
"use client";
import React from 'react';
import Card from '../ui/Card';
import Table from '../ui/Table';
// import Card from '../../ui/Card';
// import Table from '../../ui/Table';

interface Tenant {
  id: string; name: string; plan: string; users: number; status: string; joinedDate: string;
}

interface TenantManagementProps {
  tenants?: Tenant[];
  setTenants?: React.Dispatch<React.SetStateAction<Tenant[]>>;
}

const TenantManagement: React.FC<TenantManagementProps> = ({ tenants, setTenants }) => {
  const handleAddTenant = () => {
    const newTenant: Tenant = {
      id: `tenant${Date.now()}`,
      name: `New Tenant ${tenants.length + 1}`,
      plan: 'Basic',
      users: 0,
      status: 'Trial',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setTenants(prev => [...prev, newTenant]);
    alert('Mock: Tenant added!');
  };
  const handleEditTenant = (id: string) => alert(`Mock: Edit tenant ${id}`);
  const handleDeleteTenant = (id: string) => {
    if (window.confirm(`Are you sure you want to delete tenant ${id}?`)) {
      setTenants(prev => prev.filter(tenant => tenant.id !== id));
      alert(`Mock: Tenant ${id} deleted.`);
    }
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Tenant Management</h2>
      <button
        onClick={handleAddTenant}
        className="mb-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md"
      >
        Onboard New Tenant
      </button>
      <Table headers={['Name', 'Plan', 'Users', 'Status', 'Joined Date', 'Actions']}>
        {/* {tenants.map(tenant => (
          <tr key={tenant.id} className="border-b hover:bg-gray-50">
            <td className="py-3 px-4 text-sm text-gray-800">{tenant.name}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{tenant.plan}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{tenant.users}</td>
            <td className="py-3 px-4 text-sm">
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${tenant.status === 'Active' ? 'bg-green-100 text-green-800' : tenant.status === 'Trial' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{tenant.status}</span>
            </td>
            <td className="py-3 px-4 text-sm text-gray-800">{tenant.joinedDate}</td>
            <td className="py-3 px-4 text-sm">
              <button onClick={() => handleEditTenant(tenant.id)} className="text-indigo-600 hover:text-indigo-900 mr-2">Manage</button>
              <button onClick={() => handleDeleteTenant(tenant.id)} className="text-red-600 hover:text-red-900">Suspend</button>
            </td>
          </tr>
        ))} */}
      </Table>
    </Card>
  );
};

export default TenantManagement;