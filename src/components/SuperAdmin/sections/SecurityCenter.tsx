// src/components/sections/SecurityCenter.tsx
"use client";
import React from "react";
import Card from "../ui/Card";
// import Card from '../../ui/Card';

const SecurityCenter: React.FC = () => {
  const securityAlerts = [
    {
      id: "alert1",
      type: "Critical",
      description: "Unauthorized access attempt detected from IP 192.168.1.1",
      status: "New",
      date: "2025-05-25",
    },
    {
      id: "alert2",
      type: "Warning",
      description: "Outdated dependency found in user management service.",
      status: "Resolved",
      date: "2025-05-20",
    },
    {
      id: "alert3",
      type: "Info",
      description: "New security patch applied to authentication module.",
      status: "Info",
      date: "2025-05-18",
    },
  ];

  return (
    <Card>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Security Center
        </h2>
        <div className="space-y-6">
          <div className="p-4 border rounded-lg">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Two-Factor Authentication (2FA)
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Enforce 2FA for all superadmin accounts.
            </p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-3 rounded-md text-sm">
              Configure 2FA Settings
            </button>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              IP Whitelisting
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Restrict superadmin dashboard access to specific IP addresses.
            </p>
            <textarea
              rows="3"
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm mb-2"
              placeholder="Enter IPs, one per line (e.g., 192.168.1.100)"
            ></textarea>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-3 rounded-md text-sm">
              Update IP Whitelist
            </button>
          </div>
          <div className="p-4 border rounded-lg bg-yellow-50 border-yellow-300">
            <h3 className="text-lg font-semibold text-yellow-700 mb-2">
              Recent Security Alerts (Mock)
            </h3>
            <ul className="list-disc list-inside pl-2">
              <li className="text-sm text-yellow-700">
                Failed login attempt from unknown IP (203.0.113.45) - 2025-05-25
                08:15 UTC
              </li>
              <li className="text-sm text-yellow-700">
                Unusual activity detected on Tenant: Beta LLC account -
                2025-05-24 22:00 UTC
              </li>
            </ul>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Session Management
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              View and manage active superadmin sessions.
            </p>
            <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-3 rounded-md text-sm">
              View Active Sessions
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SecurityCenter;
