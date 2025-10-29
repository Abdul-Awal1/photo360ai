"use client";
import React, { useState } from "react";
const EarningsChart: React.FC = () => {
  const earningsData = [
    { month: "May", earning: 120 },
    { month: "Jun", earning: 180 },
    { month: "Jul", earning: 250 },
    { month: "Aug", earning: 220 },
    { month: "Sep", earning: 300 },
    { month: "Oct", earning: 280 },
  ];
  const maxEarning = Math.max(...earningsData.map((d) => d.earning));
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="font-bold text-lg text-slate-800 mb-4">
        Earnings Overview
      </h3>
      <div className="flex justify-around items-end h-48 border-b border-slate-200 pb-2">
        {earningsData.map((data) => (
          <div key={data.month} className="flex flex-col items-center">
            <div
              className="w-8 bg-blue-500 rounded-t-md hover:bg-blue-600 transition-colors"
              style={{ height: `${(data.earning / maxEarning) * 100}%` }}
              title={`$${data.earning}`}
            ></div>
            <span className="text-xs text-slate-500 mt-2">{data.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default EarningsChart;
