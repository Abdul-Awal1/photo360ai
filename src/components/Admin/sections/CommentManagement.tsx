// src/components/admin/sections/CommentManagement.tsx

import Card from '@/components/SuperAdmin/ui/Card';
import React, { useState } from 'react';


interface CommentManagementProps {
  aiSettings?: any; // Ideally, define a proper interface for aiSettings
  setAiSettings?: React.Dispatch<React.SetStateAction<any>>;
  recentActivities?: any[]; // Ideally, define a proper interface for recentActivities
}

const CommentManagement: React.FC<CommentManagementProps> = ({ aiSettings, setAiSettings, recentActivities }) => {
  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Comment Management (AI Settings)</h2>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Overall AI Settings</h3>
        <div className="flex items-center mb-4">
          <label htmlFor="globalAutoReply" className="flex-grow text-gray-700">Global Auto-Reply:</label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="globalAutoReply"
              className="sr-only peer"
              // checked={aiSettings.globalAutoReply}
              // onChange={(e) => setAiSettings({ ...aiSettings, globalAutoReply: e.target.checked })}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div className="mb-4">
          <label htmlFor="defaultReplyTone" className="block text-gray-700 text-sm font-bold mb-2">Default Reply Tone:</label>
          <select
            id="defaultReplyTone"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.defaultReplyTone}
            // onChange={(e) => setAiSettings({ ...aiSettings, defaultReplyTone: e.target.value })}
          >
            <option>Formal</option>
            <option>Friendly</option>
            <option>Humorous</option>
            <option>Casual</option>
            <option>Brand-Consistent</option>
          </select>
        </div>
        <div className="flex items-center mb-4">
          <label htmlFor="multilingualSupport" className="flex-grow text-gray-700">Multilingual Support:</label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="multilingualSupport"
              className="sr-only peer"
              // checked={aiSettings.multilingualSupport}
              // onChange={(e) => setAiSettings({ ...aiSettings, multilingualSupport: e.target.checked })}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div className="flex items-center mb-4">
          <label htmlFor="inboxAutoReply" className="flex-grow text-gray-700">Inbox Auto-Reply:</label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="inboxAutoReply"
              className="sr-only peer"
              // checked={aiSettings.inboxAutoReply}
              // onChange={(e) => setAiSettings({ ...aiSettings, inboxAutoReply: e.target.checked })}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Comment Filtering & Skipping</h3>
        <div className="mb-4">
          <label htmlFor="spamSensitivity" className="block text-gray-700 text-sm font-bold mb-2">Spam/Irrelevant Detection Sensitivity:</label>
          <select
            id="spamSensitivity"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.spamSensitivity}
            // onChange={(e) => setAiSettings({ ...aiSettings, spamSensitivity: e.target.value })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="ignoreKeywords" className="block text-gray-700 text-sm font-bold mb-2">Keyword Filters (Ignore):</label>
          <textarea
            id="ignoreKeywords"
            rows={3}
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.ignoreKeywords}
            // onChange={(e) => setAiSettings({ ...aiSettings, ignoreKeywords: e.target.value })}
            placeholder="e.g., spam, irrelevant, unsubscribe"
          ></textarea>
        </div>
        <div className="mb-4">
          <label htmlFor="sentimentThreshold" className="block text-gray-700 text-sm font-bold mb-2">Sentiment Threshold (Ignore if below): <span className="font-normal text-blue-600">
            {/* {aiSettings.sentimentThreshold} */}
            </span></label>
          <input
            type="range"
            id="sentimentThreshold"
            min="-1"
            max="0"
            step="0.1"
            // value={aiSettings.sentimentThreshold}
            // onChange={(e) => setAiSettings({ ...aiSettings, sentimentThreshold: parseFloat(e.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
          />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Duplicate Reply Prevention</h3>
        <div className="mb-4">
          <p className="text-gray-700 text-sm mb-2">
            The system automatically prevents duplicate replies by tracking previous AI interactions within a comment thread.
          </p>
          <label htmlFor="replyCooldown" className="block text-gray-700 text-sm font-bold mb-2">Reply Cooldown (per comment thread):</label>
          <select
            id="replyCooldown"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.replyCooldown}
            // onChange={(e) => setAiSettings({ ...aiSettings, replyCooldown: e.target.value })}
          >
            <option>5 min</option>
            <option>15 min</option>
            <option>1 hour</option>
            <option>24 hours</option>
          </select>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Review Recent AI Replies</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Comment Text</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">AI Reply</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Page</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Timestamp</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* recentActivities.filter(a => a.type === 'AI Reply').map(activit */}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  );
};

export default CommentManagement;


// {recentActivities.filter(a => a.type === 'AI Reply').map(activity => (
//                 <tr key={activity.id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
//                   <td className="py-3 px-4 text-sm text-gray-800 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">{activity.description.split('on')[0]?.replace('AI replied to "', '').replace('"', '')}</td>
//                   <td className="py-3 px-4 text-sm text-gray-800 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">Generated reply...</td> {/* Placeholder for actual reply */}
//                   <td className="py-3 px-4 text-sm text-gray-800">{activity.description.split('on ')[1]?.split(' ')[0] || 'N/A'}</td>
//                   <td className="py-3 px-4 text-sm text-gray-800">{new Date(activity.timestamp).toLocaleString()}</td>
//                   <td className="py-3 px-4 text-sm">
//                     <button onClick={() => alert("Marking as inappropriate...")} className="text-red-600 hover:text-red-900 mr-2">Inappropriate</button>
//                     <a href="#" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-900">View on FB</a>
//                   </td>
//                 </tr>
//               ))}