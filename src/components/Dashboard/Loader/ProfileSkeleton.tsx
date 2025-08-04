import React from "react";

const ProfileSkeleton: React.FC = () => {
  return (
    <div className="animate-pulse">
      {/* Profile Information Card Skeleton */}
      <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-8">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="h-6 bg-gray-300 rounded w-48 mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-4 bg-gray-300 rounded w-32"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-16"></div>
                <div className="h-4 bg-gray-300 rounded w-48"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-18"></div>
                <div className="h-4 bg-gray-300 rounded w-36"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-28"></div>
                <div className="h-4 bg-gray-300 rounded w-24"></div>
              </div>
            </div>
          </div>
          <div className="h-10 bg-gray-300 rounded-lg w-24 ml-4"></div>
        </div>
      </div>

      {/* Notification Settings Card Skeleton */}
      <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-8">
        <div className="h-6 bg-gray-300 rounded w-52 mb-4"></div>
        <div className="flex justify-between items-center">
          <div className="flex-1">
            <div className="h-5 bg-gray-300 rounded w-36 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-80"></div>
          </div>
          <div className="w-11 h-6 bg-gray-300 rounded-full ml-4"></div>
        </div>
      </div>

      {/* Subscriptions Section Skeleton */}
      <div>
        {/* <div className="h-6 bg-gray-300 rounded w-44 mb-4"></div> */}
        <div className="overflow-x-auto">
          <div className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
            {/* Table Header Skeleton */}
            <div className="bg-gray-100 border-b border-gray-200">
              <div className="flex">
                <div className="py-3 px-4 flex-1">
                  <div className="h-3 bg-gray-300 rounded w-20"></div>
                </div>
                <div className="py-3 px-4 flex-1">
                  <div className="h-3 bg-gray-300 rounded w-16"></div>
                </div>
                <div className="py-3 px-4 flex-1">
                  <div className="h-3 bg-gray-300 rounded w-12"></div>
                </div>
                <div className="py-3 px-4 flex-1">
                  <div className="h-3 bg-gray-300 rounded w-24"></div>
                </div>
                <div className="py-3 px-4 flex-1">
                  <div className="h-3 bg-gray-300 rounded w-32"></div>
                </div>
              </div>
            </div>

            {/* Table Body Skeleton - Multiple Rows */}
            <div className="divide-y divide-gray-200">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="flex hover:bg-gray-50">
                  <div className="py-4 px-4 flex-1">
                    <div className="h-4 bg-gray-300 rounded w-24"></div>
                  </div>
                  <div className="py-4 px-4 flex-1">
                    <div className="h-6 bg-green-200 rounded-full w-16"></div>
                  </div>
                  <div className="py-4 px-4 flex-1">
                    <div className="h-4 bg-gray-300 rounded w-12"></div>
                  </div>
                  <div className="py-4 px-4 flex-1">
                    <div className="h-4 bg-gray-300 rounded w-16"></div>
                  </div>
                  <div className="py-4 px-4 flex-1">
                    <div className="h-4 bg-gray-300 rounded w-20"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSkeleton;
