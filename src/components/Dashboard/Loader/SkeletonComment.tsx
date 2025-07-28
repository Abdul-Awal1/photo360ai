/**
 * A skeleton loader component for a single table row.
 */
const SkeletonCommentList = () => (
  <div className="p-4 rounded-lg shadow-sm border border-gray-200 bg-white">
    <div className="animate-pulse">
      {/* Comment Header: Author and Timestamp */}
      <div className="flex justify-between items-start">
        <div className="w-1/3 h-4 bg-gray-300 rounded"></div>
        <div className="w-1/4 h-3 bg-gray-300 rounded"></div>
      </div>

      {/* Comment Content */}
      <div className="mt-3 space-y-2">
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-5/6"></div>
      </div>

      {/* AI Suggested Reply Placeholder */}
      <div className="mt-4 p-3 bg-gray-100 border border-gray-200 rounded-lg">
        <div className="h-3 bg-gray-300 rounded w-1/4 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-full mb-3"></div>
        <div className="flex space-x-2">
          <div className="h-6 w-16 bg-gray-300 rounded"></div>
          <div className="h-6 w-24 bg-gray-300 rounded"></div>
        </div>
      </div>

      {/* Action Buttons Placeholder */}
      <div className="mt-4 flex space-x-4 pt-2 border-t border-gray-100">
        <div className="h-4 bg-gray-300 rounded w-24"></div>
        <div className="h-4 bg-gray-300 rounded w-16"></div>
      </div>
    </div>
  </div>
);

/**
 * A skeleton loader for the entire table, including the header.
 */
const SkeletonComment: React.FC = ({ items = 3 }) => {
  const skeletonItems = Array.from({ length: items });

  return (
    <div className="w-full mx-auto p-4">
      {/* Tabs Placeholder */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex space-x-8">
          {/* <div className="h-5 w-32 bg-gray-200 rounded-t-md animate-pulse"></div>
          <div className="h-5 w-36 bg-gray-200 rounded-t-md animate-pulse"></div> */}
        </div>
      </div>

      {/* Comments List Placeholder */}
      <div className="space-y-4">
        {skeletonItems.map((_, index) => (
          <SkeletonCommentList key={index} />
        ))}
      </div>
    </div>
  );
};
export default SkeletonComment;
