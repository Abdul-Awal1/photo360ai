"use client";
import React, { useState } from "react";
const RecentActivityTable: React.FC = () => {
  const activities = [
    {
      id: 1,
      date: "Oct 07, 2025",
      customer: "user1@example.com",
      status: "Active",
      commission: "$10.00",
    },
    {
      id: 2,
      date: "Oct 06, 2025",
      customer: "user2@example.com",
      status: "Active",
      commission: "$10.00",
    },
    {
      id: 3,
      date: "Oct 05, 2025",
      customer: "user3@example.com",
      status: "Trial",
      commission: "$0.00",
    },
    {
      id: 4,
      date: "Oct 04, 2025",
      customer: "user4@example.com",
      status: "Canceled",
      commission: "-",
    },
    {
      id: 5,
      date: "Oct 02, 2025",
      customer: "user5@example.com",
      status: "Active",
      commission: "$15.00",
    },
  ];
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="font-bold text-lg text-slate-800 mb-4">
        Recent Referrals
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-sm text-slate-600">
              <th className="p-3 font-semibold">Date</th>
              <th className="p-3 font-semibold">Customer</th>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">Commission</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((act) => (
              <tr
                key={act.id}
                className="border-b border-slate-200 text-slate-700"
              >
                <td className="p-3">{act.date}</td>
                <td className="p-3">{act.customer}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      act.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : act.status === "Trial"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {act.status}
                  </span>
                </td>
                <td className="p-3 font-medium">{act.commission}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default RecentActivityTable;
