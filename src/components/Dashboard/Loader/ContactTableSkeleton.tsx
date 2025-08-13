import React from "react";

const ContactTableSkeleton = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left border animate-pulse">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 font-medium text-gray-600">Email</th>
            {/* <th className="px-4 py-3 font-medium text-gray-600">Title</th>
            <th className="px-4 py-3 font-medium text-gray-600">Status</th>
            <th className="px-4 py-3 font-medium text-gray-600">Actions</th> */}
          </tr>
        </thead>
        <tbody>
          {[...Array(15)].map((_, idx) => (
            <tr key={idx} className="border-t">
              {/* Email */}
              <td className="px-4 py-2">
                <div className="h-4 w-32 bg-gray-200 rounded"></div>
              </td>
              {/* Title */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactTableSkeleton;
