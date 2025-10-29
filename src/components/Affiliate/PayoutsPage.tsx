"use client";
import React from "react";

const PayoutsPage: React.FC = () => {
  const history = [
    {
      date: "2025-09-10",
      amount: "$450.00",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      date: "2025-08-09",
      amount: "$380.50",
      method: "Bank Transfer",
      status: "Completed",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 sm:p-6">
      {/* Left Column */}
      <div className="lg:col-span-2 space-y-6">
        {/* Payout History */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 overflow-x-auto">
          <h3 className="font-bold text-lg text-slate-800 mb-4">
            Payout History
          </h3>

          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="p-3 font-semibold whitespace-nowrap">
                  Date Processed
                </th>
                <th className="p-3 font-semibold whitespace-nowrap">Amount</th>
                <th className="p-3 font-semibold whitespace-nowrap">Method</th>
                <th className="p-3 font-semibold whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, i) => (
                <tr
                  key={i}
                  className="border-b border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <td className="p-3">{item.date}</td>
                  <td className="p-3 font-medium">{item.amount}</td>
                  <td className="p-3">{item.method}</td>
                  <td className="p-3">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        {/* Available Payout */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 text-center">
          <p className="text-slate-500 text-sm sm:text-base">
            Available for Payout
          </p>
          <p className="text-3xl sm:text-4xl font-bold text-slate-900 my-2">
            $420.00
          </p>
          <button className="w-full bg-blue-600 text-white font-semibold py-2.5 sm:py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base">
            Request Payout
          </button>
          <p className="text-xs text-slate-400 mt-2">Minimum payout is $50</p>
        </div>

        {/* Payout Method */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200">
          <h3 className="font-bold text-lg text-slate-800 mb-3 sm:mb-4">
            Payout Method
          </h3>
          <p className="text-slate-600 text-sm sm:text-base">Bank Transfer</p>
          <p className="text-slate-500 text-sm mt-1">**** **** **** 1234</p>
          <button className="text-blue-600 font-semibold text-sm mt-2 hover:underline">
            Change Method
          </button>
        </div>
      </div>
    </div>
  );
};

export default PayoutsPage;
