import React from "react";

const QaFormSkeleton: React.FC = () => {
  return (
    <div className="overflow-y-auto flex-grow pr-2 animate-pulse">
      {/* Description Skeleton */}
      <div className="mb-6">
        <div className="h-4 w-28 bg-gray-300 rounded mb-2"></div>
        <div className="w-full h-24 bg-gray-200 rounded-md"></div>
      </div>

      {/* Question Answer Skeleton */}
      <div className="mb-4">
        <div className="h-5 w-44 bg-gray-300 rounded mb-3"></div>

        <div className="space-y-4">
          {[...Array(2)].map((_, index) => (
            <div
              key={index}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative"
            >
              {/* Remove button skeleton */}
              <div className="absolute top-2 right-2 h-4 w-4 bg-gray-300 rounded"></div>

              {/* Question Input Skeleton */}
              <div className="mb-3">
                <div className="h-4 w-28 bg-gray-300 rounded mb-2"></div>
                <div className="w-full h-8 bg-gray-200 rounded-md"></div>
              </div>

              {/* Answer Textarea Skeleton */}
              <div>
                <div className="h-4 w-24 bg-gray-300 rounded mb-2"></div>
                <div className="w-full h-12 bg-gray-200 rounded-md"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Question Button Skeleton */}
        <div className="mt-4 h-10 w-44 bg-gray-200 rounded-md border-2 border-dashed"></div>
      </div>
    </div>
  );
};

export default QaFormSkeleton;
