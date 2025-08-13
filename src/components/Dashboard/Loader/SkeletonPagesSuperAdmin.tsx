import React from "react";

const SkeletonPagesSuperAdmin = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left border animate-pulse">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 font-medium text-gray-600">Page Name</th>
            <th className="px-4 py-3 font-medium text-gray-600">Owner</th>
            <th className="px-4 py-3 font-medium text-gray-600">Status</th>
            <th className="px-4 py-3 font-medium text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {[...Array(10)].map((_, idx) => (
            <tr key={idx} className="border-t">
              {/* Email */}
              <td className="px-4 py-2">
                <div className="h-4 w-32 bg-gray-200 rounded"></div>
              </td>
              {/* Title */}
              <td className="px-4 py-2">
                <div className="h-4 w-48 bg-gray-200 rounded"></div>
              </td>
              {/* Status */}
              <td className="px-4 py-2">
                <div className="h-5 w-20 bg-gray-200 rounded-full"></div>
              </td>
              {/* Actions */}
              <td className="px-4 py-2 flex gap-2">
                <div className="h-6 w-20 bg-gray-200 rounded"></div>
                {/* <div className="h-6 w-28 bg-gray-200 rounded"></div> */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SkeletonPagesSuperAdmin;
