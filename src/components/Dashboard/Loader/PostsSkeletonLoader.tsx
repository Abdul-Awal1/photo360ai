import React from "react";

const PostsSkeletonLoader = () => {
  return (
    <>
      <div className="overflow-x-auto animate-pulse">
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
          {/* Table Header */}
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              {[...Array(3)].map((_, i) => (
                <th key={i} className="py-3 px-4">
                  <div className="h-3 bg-gray-300 rounded w-24"></div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {[...Array(10)].map((_, rowIdx) => (
              <tr
                key={rowIdx}
                className="border-b border-gray-200 last:border-b-0"
              >
                {/* Page Name cell */}
                <td className="py-3 px-4">
                  <div className="h-4 bg-gray-200 rounded w-32"></div>
                </td>

                {/* Post cell */}
                <td className="py-3 px-4">
                  <div className="h-4 bg-gray-200 rounded w-48"></div>
                </td>

                {/* Action button cell */}
                <td className="py-3 px-4">
                  <div className="h-8 bg-gray-200 rounded-lg w-20"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default PostsSkeletonLoader;
