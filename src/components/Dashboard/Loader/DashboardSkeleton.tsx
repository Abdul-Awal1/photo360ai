import React from "react";

// Reusable card skeleton for dashboard stats
const StatCardSkeleton = () => (
  <div className="bg-gray-50 p-6 rounded-lg shadow-md border-l-4 border-gray-200 flex flex-col justify-between animate-pulse overflow-hidden">
    <div className="flex justify-between items-start gap-5">
      <div className="h-5 w-3/4 bg-gray-200 rounded-md"></div>
      <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
    </div>
    <div className="h-10 w-1/2 bg-gray-200 rounded-md mt-4"></div>
  </div>
);

// Reusable skeleton for summary section
const SummarySkeleton = ({ color }) => (
  <div
    className={`bg-gradient-to-r from-${color}-100 to-${color}-300 shadow-md rounded-2xl p-6 border border-gray-100 animate-pulse`}
  >
    <div className="h-6 w-1/2 bg-gray-200 rounded-md mb-3"></div>
    <div className="h-1 w-20 bg-gray-200 rounded-full mb-6"></div>
    <div className="grid grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((_, i) => (
        <div
          key={i}
          className={`bg-gradient-to-br from-${color}-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-${color}-400`}
        >
          <div className="flex justify-between items-start">
            <div className="h-5 w-3/4 bg-gray-200 rounded-md"></div>
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>
          <div className="h-10 w-1/2 bg-gray-200 rounded-md mt-4"></div>
        </div>
      ))}
    </div>
  </div>
);

const DashboardSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top cards */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>

      {/* Summary sections */}
      <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-8 mt-8">
        <SummarySkeleton color="blue" />
        <SummarySkeleton color="green" />
        <SummarySkeleton color="orange" />
      </div>
    </div>
  );
};

export default DashboardSkeleton;
