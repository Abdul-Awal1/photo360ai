import React from "react";

const PackageSkeleton = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {[...Array(6)].map((_, idx) => (
        <div
          key={idx}
          className="relative p-5 bg-white border rounded-xl shadow-lg overflow-hidden animate-pulse"
        >
          {/* Top gradient bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200" />

          {/* Header row */}
          <div className="flex justify-between items-center mt-2">
            <div className="h-6 w-32 bg-gray-200 rounded"></div>
            <div className="h-5 w-16 bg-gray-200 rounded-full"></div>
          </div>

          {/* Price */}
          <div className="h-4 w-24 bg-gray-200 rounded mt-2 mb-4"></div>

          {/* Feature list */}
          <div className="mt-2 space-y-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-4 w-full bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PackageSkeleton;
