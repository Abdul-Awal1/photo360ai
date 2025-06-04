// src/components/sections/SystemMonitoring.tsx
"use client";
import React from 'react';
import Card from '../ui/Card';
// import Card from '../../ui/Card';

interface SystemMetrics {
  serverUptime: string; cpuUsage: string; memoryUsage: string; dbConnections: number; activeServices: string[]; errorRate: string;
}

interface SystemMonitoringProps {
  systemMetrics?: SystemMetrics;
  setSystemMetrics?: React.Dispatch<React.SetStateAction<SystemMetrics>>;
}

const SystemMonitoring: React.FC<SystemMonitoringProps> = ({ systemMetrics, setSystemMetrics }) => {
  const toggleService = (serviceName: string) => {
    alert(`Mock: Attempting to toggle service: ${serviceName}`);
  };

  return (
    <Card>
      <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">System Monitoring</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">CPU Usage (%)</h3>
          {/* Placeholder for chart */}
          <div className="h-40 bg-blue-100 rounded flex items-center justify-center text-blue-500">Chart Placeholder</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">Memory Usage (%)</h3>
          {/* Placeholder for chart */}
          <div className="h-40 bg-indigo-100 rounded flex items-center justify-center text-indigo-500">Chart Placeholder</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">Database Performance</h3>
          <p className="text-sm">Active Connections: 
            {/* {systemMetrics.dbConnections} */}
            </p>
          <p className="text-sm">Query Latency: 15ms (avg)</p>
          {/* Placeholder for chart */}
          <div className="h-32 mt-2 bg-purple-100 rounded flex items-center justify-center text-purple-500">DB Load Chart</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">API Health</h3>
          <p className="text-sm">Error Rate: 
            {/* {systemMetrics.errorRate} */}
            </p>
          <p className="text-sm">Avg Response Time: 120ms</p>
           {/* Placeholder for chart */}
          <div className="h-32 mt-2 bg-green-100 rounded flex items-center justify-center text-green-500">API Latency Chart</div>
        </div>
      </div>
       <div>
          <h3 className="text-lg font-semibold mb-2">Active Services Status</h3>
          <ul className="list-disc list-inside pl-2">
            {/* {systemMetrics.activeServices.map(service => (
                <li key={service} className="text-sm text-gray-700 mb-1">
                    {service}: <span className="text-green-600 font-semibold">Running</span>
                </li>
            ))} */}
             <li className="text-sm text-gray-700 mb-1">
                Background Jobs: <span className="text-yellow-600 font-semibold">Degraded Performance</span>
            </li>
          </ul>
       </div>
    </div>
    </Card>
  );
};

export default SystemMonitoring;