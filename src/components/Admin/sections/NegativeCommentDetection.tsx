// src/components/admin/sections/NegativeCommentDetection.tsx
import Card from "@/components/SuperAdmin/ui/Card";
import React from "react";

interface NegativeCommentDetectionProps {
  flaggedComments?: any[]; // Define proper interface
  setFlaggedComments?: React.Dispatch<React.SetStateAction<any[]>>;
  aiSettings?: any; // Define proper interface
  setAiSettings?: React.Dispatch<React.SetStateAction<any>>;
}

const NegativeCommentDetection: React.FC<NegativeCommentDetectionProps> = ({
  flaggedComments,
  setFlaggedComments,
  aiSettings,
  setAiSettings,
}) => {
  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Negative Comment Detection & Notification
      </h2>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Flagged Comments
        </h3>
        <div className="overflow-x-auto mb-6">
          <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Comment Text
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Category
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Sentiment
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Page
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {/* {flaggedComments.map(comment => (
                <tr key={comment.id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-800 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">{comment.text}</td>
                  <td className="py-3 px-4 text-sm text-gray-800">{comment.category}</td>
                  <td className="py-3 px-4 text-sm text-gray-800">{comment.sentiment}</td>
                  <td className="py-3 px-4 text-sm text-gray-800">{comment.page}</td>
                  <td className="py-3 px-4 text-sm text-gray-800">{new Date(comment.timestamp).toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${comment.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                      {comment.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <button onClick={() => alert(`Reviewing comment: ${comment.text}`)} className="text-indigo-600 hover:text-indigo-900 mr-2">Review</button>
                    <button onClick={() => setFlaggedComments(flaggedComments.filter(fc => fc.id !== comment.id))} className="text-red-600 hover:text-red-900">Dismiss</button>
                  </td>
                </tr>
              ))} */}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Notification Settings
        </h3>
        <div className="flex items-center mb-4">
          <label
            htmlFor="realtimeNotifications"
            className="flex-grow text-gray-700"
          >
            Real-time Notifications:
          </label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="realtimeNotifications"
              className="sr-only peer"
              checked={true} // Mocked as always on for this design
              onChange={() => {}}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div className="flex items-center mb-4">
          <label htmlFor="emailAlerts" className="flex-grow text-gray-700">
            Email Alerts:
          </label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="emailAlerts"
              className="sr-only peer"
              checked={true} // Mocked as always on for this design
              onChange={() => {}}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div className="mb-4">
          <label
            htmlFor="notificationEmails"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Recipient Emails (comma-separated):
          </label>
          <input
            type="text"
            id="notificationEmails"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.notificationEmails}
            // onChange={(e) => setAiSettings({ ...aiSettings, notificationEmails: e.target.value })}
            placeholder="email1@example.com, email2@example.com"
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="notificationFrequency"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Notification Frequency:
          </label>
          <select
            id="notificationFrequency"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.notificationFrequency}
            // onChange={(e) => setAiSettings({ ...aiSettings, notificationFrequency: e.target.value })}
          >
            <option>Instant</option>
            <option>Hourly Digest</option>
            <option>Daily Digest</option>
          </select>
        </div>
        <div className="mb-4">
          <label
            htmlFor="minFlaggingThreshold"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Minimum Flagging Threshold (Sentiment):{" "}
            <span className="font-normal text-blue-600">
              {/* {aiSettings.minFlaggingThreshold} */}
            </span>
          </label>
          <input
            type="range"
            id="minFlaggingThreshold"
            min="-1"
            max="0"
            step="0.1"
            // value={aiSettings.minFlaggingThreshold}
            // onChange={(e) => setAiSettings({ ...aiSettings, minFlaggingThreshold: parseFloat(e.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
          />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Optional Actions (Admin Permissions)
        </h3>
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            id="hideComments"
            className="form-checkbox h-5 w-5 text-blue-600 rounded"
          />
          <label htmlFor="hideComments" className="ml-2 text-gray-700">
            Grant permission to hide harmful comments automatically.
          </label>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="reportComments"
            className="form-checkbox h-5 w-5 text-blue-600 rounded"
          />
          <label htmlFor="reportComments" className="ml-2 text-gray-700">
            Grant permission to report comments to Facebook.
          </label>
        </div>
      </div>
    </Card>
  );
};

export default NegativeCommentDetection;
