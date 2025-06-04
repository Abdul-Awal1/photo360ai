// --- /components/dashboard/ActivityLogs.tsx ---
import React from 'react';

// Define the types for activity and page objects
interface Activity {
  id: string;
  timestamp: string;
  type: string;
  description: string;
}

interface Page {
  id: string;
  name: string;
}

// Define the props for the component
interface ActivityLogsProps {
  recentActivities?: Activity[];
  pages?: Page[];
}

const ActivityLogs: React.FC<ActivityLogsProps> = ({ recentActivities, pages }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Activity Logs</h2>

      {/* Filter Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="dateRange" className="block text-gray-700 text-sm font-bold mb-2">Date Range:</label>
          <input type="date" id="dateRange" className="shadow border rounded-lg w-full py-2 px-3 text-gray-700" />
        </div>
        <div>
          <label htmlFor="activityType" className="block text-gray-700 text-sm font-bold mb-2">Activity Type:</label>
          <select id="activityType" className="shadow border rounded-lg w-full py-2 px-3 text-gray-700">
            <option>All</option>
            <option>AI Replies</option>
            <option>Flagged Comments</option>
            <option>Admin Actions</option>
            <option>System Alerts</option>
          </select>
        </div>
        <div>
          <label htmlFor="pageFilter" className="block text-gray-700 text-sm font-bold mb-2">Page:</label>
          <select id="pageFilter" className="shadow border rounded-lg w-full py-2 px-3 text-gray-700">
            <option>All Pages</option>
            {/* {pages.map(page => (
              <option key={page.id} value={page.id}>
                {page.name}
              </option>
            ))} */}
          </select>
        </div>
      </div>

      {/* Activity Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Timestamp</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Activity Type</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Description</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Performer</th>
            </tr>
          </thead>
          <tbody>
            {/* {recentActivities.map((activity) => (
              <tr key={activity.id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                <td className="py-3 px-4 text-sm text-gray-800">{new Date(activity.timestamp).toLocaleString()}</td>
                <td className="py-3 px-4 text-sm text-gray-800">{activity.type}</td>
                <td className="py-3 px-4 text-sm text-gray-800">{activity.description}</td>
                <td className="py-3 px-4 text-sm text-gray-800">
                  {activity.type.includes('Admin') ? 'Admin Name' : 'System'}
                </td>
              </tr>
            ))} */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
