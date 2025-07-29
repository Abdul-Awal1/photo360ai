/**
 * A skeleton loader component for a single table row with four columns.
 */
const SkeletonRow = () => (
  <tr className="border-b border-gray-200 last:border-b-0 dark:border-gray-700">
    <td className="py-3 px-4">
      <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
    </td>
    <td className="py-3 px-4">
      <div className="animate-pulse h-6 w-24 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
    </td>
    <td className="py-3 px-4">
      <div className="animate-pulse h-8 w-28 bg-gray-300 dark:bg-gray-600 rounded-md"></div>
    </td>
    <td className="py-3 px-4">
      <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
    </td>
  </tr>
);

/**
 * A skeleton loader for the entire table with four columns, including the header.
 */
const SkeletonTable: React.FC = () => {
  return (
    <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm">
      <thead className="bg-gray-100 dark:bg-gray-700">
        <tr>
          <th className="py-3 px-4 text-left">
            <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
          </th>
          <th className="py-3 px-4 text-left">
            <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/3"></div>
          </th>
          <th className="py-3 px-4 text-left">
            <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
          </th>
          <th className="py-3 px-4 text-left">
            <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
          </th>
        </tr>
      </thead>
      <tbody>
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </tbody>
    </table>
  );
};

export default SkeletonTable;
