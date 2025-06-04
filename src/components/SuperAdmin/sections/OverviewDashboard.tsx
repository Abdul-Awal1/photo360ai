// src/components/sections/OverviewDashboard.tsx
"use client";
import React from 'react';
import Card from '../ui/Card';
// import Card from '../../ui/Card';

interface OverviewDashboardProps {
  users?: any[];
  tenants?: any[];
  systemMetrics?: any;
  auditLogs?: any[];
  setActiveSection?: (section: string) => void;
}

const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ users, tenants, systemMetrics, auditLogs, setActiveSection }) => {
  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Superadmin Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-sky-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          {/* <p className="text-4xl font-extrabold">{users.length}</p> */}
          <p className="text-sm">Total Users</p>
        </div>
        <div className="bg-teal-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          {/* <p className="text-4xl font-extrabold">{tenants.length}</p> */}
          <p className="text-sm">Active Tenants</p>
        </div>
        <div className="bg-amber-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          {/* <p className="text-4xl font-extrabold">{systemMetrics.activeServices.length}</p> */}
          <p className="text-sm">Running Services</p>
        </div>
        <div className="bg-rose-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          <p className="text-4xl font-extrabold">3</p> {/* Mocked */}
          <p className="text-sm">Critical Alerts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">System Status</h3>
          <p className="text-sm text-gray-600 mb-1">Server Uptime: 
            {/* <span className="font-semibold text-green-600">{systemMetrics.serverUptime}

          </span> */}
          </p>
          <p className="text-sm text-gray-600 mb-1">CPU Usage: 
            {/* <span className="font-semibold text-blue-600">{systemMetrics.cpuUsage}</span> */}
            </p>
          <p className="text-sm text-gray-600 mb-1">Memory Usage: 
            {/* <span className="font-semibold text-indigo-600">{systemMetrics.memoryUsage}</span> */}
            </p>
          <p className="text-sm text-gray-600 mb-1">DB Connections: 
            {/* <span className="font-semibold text-purple-600">{systemMetrics.dbConnections}</span> */}
            </p>
          <p className="text-sm text-gray-600 mb-1">Error Rate: 
            {/* <span className="font-semibold text-red-600">{systemMetrics.errorRate}</span> */}
            </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Recent Audit Logs (Last 3)</h3>
          {/* {auditLogs.slice(0,3).map(log => (
            <div key={log.id} className="mb-2 pb-2 border-b border-gray-200 last:border-b-0">
              <p className="text-sm font-medium text-gray-800">{log.action} <span className="text-xs text-gray-500">by {log.user}</span></p>
              <p className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</p>
            </div>
          ))} */}
          <button 
          // onClick={() => setActiveSection('audit-logs')} 
          className="mt-2 text-sm text-indigo-600 hover:text-indigo-800">View All Logs</button>
        </div>
      </div>
    </Card>
  );
};

export default OverviewDashboard;