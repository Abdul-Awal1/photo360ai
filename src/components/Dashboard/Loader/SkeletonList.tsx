import React from "react";

/**
 * A skeleton loader component for a single post card.
 * It mimics the structure of an actual post card with placeholder elements.
 */
const SkeletonCard = () => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
    {/* Placeholder for the image */}
    <div className="w-full h-48 bg-gray-200 animate-pulse"></div>
    <div className="p-6">
      {/* Placeholder for the title */}
      <div className="h-6 w-3/4 mb-4 bg-gray-200 rounded animate-pulse"></div>

      {/* Placeholder for the description */}
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse"></div>
      </div>

      {/* Placeholder for metadata (username and date) */}
      <div className="flex justify-between items-center mt-6 mb-4">
        <div className="h-4 w-1/4 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse"></div>
      </div>

      {/* Placeholder for the "Read More" button */}
      <div className="h-10 w-28 bg-gray-200 rounded-md animate-pulse"></div>
    </div>
  </div>
);

/**
 * A skeleton loader for a list of posts, including tab placeholders.
 * @param {object} props - The component props.
 * @param {number} [props.items=3] - The number of skeleton items to display.
 */
const SkeletonList = ({ items = 6 }) => {
  // Create an array to map over for rendering skeleton items
  const skeletonItems = Array.from({ length: items });

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skeletonItems.map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkeletonList;
