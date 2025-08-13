import React from "react";

const UserTableSkeleton = () => {
  const skeletonRows = Array(10).fill(null); // You can change this number

  return (
    <div className="overflow-x-auto animate-pulse">
      <table className="w-full bg-white rounded-lg shadow-sm">
        <thead className="bg-gray-100 border-b border-gray-200">
          <tr>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
              Name
            </th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
              Email
            </th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
              Status
            </th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
              Package Name
            </th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
              Remaining/Total Comments
            </th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
              Subscription Expiry Date
            </th>
            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {skeletonRows.map((_, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </td>
              <td className="py-3 px-4">
                <div className="h-4 bg-gray-200 rounded w-40"></div>
              </td>
              <td className="py-3 px-4">
                <div className="h-5 w-16 rounded-full bg-gray-200"></div>
              </td>
              <td className="py-3 px-4">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </td>
              <td className="py-3 px-4">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </td>
              <td className="py-3 px-4">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </td>
              <td className="py-3 px-4 space-x-2">
                <div className="flex gap-2">
                  <div className="h-6 w-16 bg-gray-200 rounded-md"></div>
                  <div className="h-6 w-16 bg-gray-200 rounded-md"></div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTableSkeleton;
