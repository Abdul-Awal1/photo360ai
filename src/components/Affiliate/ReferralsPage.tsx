"use client";
import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";

const ReferralsPage: React.FC = () => {
  const referrals = [
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer1@email.com",
      date: "2025-10-01",
      status: "Active",
      plan: "Pro",
      commission: "$250.00",
    },
    {
      email: "customer2@email.com",
      date: "2025-09-25",
      status: "Active",
      plan: "Basic",
      commission: "$120.50",
    },
    {
      email: "customer3@email.com",
      date: "2025-09-22",
      status: "Trial",
      plan: "Pro",
      commission: "$0.00",
    },
    {
      email: "customer4@email.com",
      date: "2025-09-15",
      status: "Canceled",
      plan: "Basic",
      commission: "$50.00",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search referrals..."
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-300 rounded-lg bg-white text-slate-700 font-semibold hover:bg-slate-50 w-full sm:w-auto">
          <SlidersHorizontal size={16} /> Filter
        </button>
      </div>

      {/* Desktop/Table Layout */}
      <div className="hidden md:block bg-white p-4 rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <th className="p-3 font-semibold whitespace-nowrap">
                Customer Email
              </th>
              <th className="p-3 font-semibold whitespace-nowrap">
                Sign-up Date
              </th>
              <th className="p-3 font-semibold whitespace-nowrap">Status</th>
              <th className="p-3 font-semibold whitespace-nowrap">Plan</th>
              <th className="p-3 font-semibold whitespace-nowrap">
                Lifetime Commission
              </th>
            </tr>
          </thead>
          <tbody>
            {referrals.map((ref, i) => (
              <tr
                key={i}
                className="border-b border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <td className="p-3">{ref.email}</td>
                <td className="p-3">{ref.date}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      ref.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : ref.status === "Trial"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {ref.status}
                  </span>
                </td>
                <td className="p-3">{ref.plan}</td>
                <td className="p-3 font-medium">{ref.commission}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="grid grid-cols-1 md:hidden gap-4">
        {referrals.map((ref, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-sm"
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold text-slate-800">{ref.email}</p>
              <span
                className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                  ref.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : ref.status === "Trial"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {ref.status}
              </span>
            </div>
            <p className="text-slate-500 mt-1">Date: {ref.date}</p>
            <p className="mt-1">Plan: {ref.plan}</p>
            <p className="font-medium mt-1 text-blue-600">
              Commission: {ref.commission}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReferralsPage;
