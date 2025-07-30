import React from "react";

// Reusable Card component
const Card = ({ children, className }) => (
  <div className={`bg-white shadow-lg rounded-xl overflow-hidden ${className}`}>
    {children}
  </div>
);

// Dashboard Skeleton Loader matching the uploaded layout
const SuperAdminDashboardSkeleton = () => {
  const skeletonItems = Array.from({ length: 9 });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6 p-4">
      {skeletonItems.map((_, index) => (
        <Card
          key={index}
          className="animate-pulse p-6 border-l-[4px] border-gray-200"
        >
          <div className="flex justify-between items-start">
            {/* Title skeleton */}
            <div className="h-5 w-2/3 bg-gray-200 rounded-md"></div>

            {/* Icon circle */}
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>

          {/* Value Skeleton */}
          <div className="mt-6 h-10 w-1/3 bg-gray-200 rounded-md"></div>
        </Card>
      ))}
    </div>
  );
};

export default SuperAdminDashboardSkeleton;
