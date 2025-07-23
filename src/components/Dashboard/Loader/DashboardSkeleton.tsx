import React from "react";

// A reusable Card component for consistent styling
const Card = ({ children, className }) => (
  <div className={`bg-white shadow-lg rounded-xl overflow-hidden ${className}`}>
    {children}
  </div>
);

// The Skeleton Loader Component
const DashboardSkeletonList = () => {
  // Array to easily map over and create four skeleton cards
  const skeletonItems = Array(4).fill(0);

  return (
    <Card>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-6">
          {/* Map over the array to render skeleton cards */}
          {skeletonItems.map((item, index) => (
            <div
              key={index}
              className={`bg-gray-50 p-6 rounded-lg shadow-md border-l-4 ${item.borderColor} flex flex-col justify-between animate-pulse`}
            >
              <div className="flex justify-between items-start gap-5">
                {/* Skeleton for the card title */}
                <div className="h-5 w-3/4 bg-gray-200 rounded-md"></div>
                {/* Skeleton for the icon */}
                <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
              </div>
              {/* Skeleton for the large number */}
              <div className="h-10 w-1/2 bg-gray-200 rounded-md mt-4"></div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

// Main App component to demonstrate the skeleton loader
const DashboardSkeleton = ({ items = 6 }) => {
  // In a real app, you would have a loading state, e.g., const [isLoading, setIsLoading] = useState(true);
  // For demonstration, we'll just show the skeleton.
  return (
    <div className="min-h-screen ">
      <div className="max-w-8xl mx-auto">
        <DashboardSkeletonList />
      </div>
    </div>
  );
};
export default DashboardSkeleton;
