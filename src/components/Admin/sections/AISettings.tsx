// --- /components/dashboard/AISettingsComponent.tsx ---
import React from 'react';

// Define the type for aiSettings
interface AiSettings {
  defaultReplyTone: string;
  customInstructions: string;
}

// Define the props for the component
interface AISettingsComponentProps {
  aiSettings?: AiSettings;
  setAiSettings?: React.Dispatch<React.SetStateAction<AiSettings>>;
}

const AISettingsComponent: React.FC<AISettingsComponentProps> = ({ aiSettings, setAiSettings }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">AI Settings & Reply Customization</h2>

      {/* Reply Tone & Style */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Reply Tone & Style</h3>
        <div className="mb-4">
          <label htmlFor="overallTone" className="block text-gray-700 text-sm font-bold mb-2">Overall Tone:</label>
          <select
            id="overallTone"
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
        <div className="mb-4">
          <label htmlFor="customInstructions" className="block text-gray-700 text-sm font-bold mb-2">Custom Instructions/Guidelines for AI:</label>
          <textarea
            id="customInstructions"
            rows={4}
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="e.g., 'Always use emojis,' 'Do not use slang,' 'Emphasize sustainability.'"
            // value={aiSettings.customInstructions} // Managing state for customInstructions
            // onChange={(e) => setAiSettings({ ...aiSettings, customInstructions: e.target.value })}
          ></textarea>
        </div>
      </div>

      {/* Keyword-Specific Replies */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Keyword-Specific Replies</h3>
        <p className="text-sm text-gray-600 mb-4">Configure specific replies for promotions, product-specific answers, or FAQ-style responses based on keywords.</p>
        <div className="bg-gray-50 p-4 rounded-lg mb-3 border border-gray-200">
          <h4 className="font-semibold mb-2">Example Rule: Promotions</h4>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm font-bold mb-1">Trigger Keyword(s):</label>
            <input type="text" className="shadow border rounded-lg w-full py-2 px-3 text-gray-700" defaultValue="discount, promo, sale" readOnly />
          </div>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm font-bold mb-1">AI Reply Template:</label>
            <textarea rows={2} className="shadow border rounded-lg w-full py-2 px-3 text-gray-700" defaultValue="Check out our latest promotions here: [Link to Promotions Page]! Don't miss out." readOnly></textarea>
          </div>
          <div className="flex justify-end">
            <button onClick={() => alert("Editing rule...")} className="text-indigo-600 hover:text-indigo-900 mr-2">Edit</button>
            <button onClick={() => alert("Deleting rule...")} className="text-red-600 hover:text-red-900">Delete</button>
          </div>
        </div>
        <button onClick={() => alert("Adding new keyword rule...")} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 ease-in-out">Add New Keyword Rule</button>
      </div>

      {/* Negative Keywords */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Negative Keywords (for AI to avoid)</h3>
        <div className="mb-4">
          <label htmlFor="negativeKeywords" className="block text-gray-700 text-sm font-bold mb-2">Keywords AI should avoid mentioning:</label>
          <textarea
            id="negativeKeywords"
            rows={3}
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="e.g., competitor, sensitive topic, old product"
            defaultValue="competitor, outdated features" // Or manage with aiSettings state
          ></textarea>
        </div>
      </div>

      {/* AI Auto-Replies Toggle */}
      <div>
        <h3 className="text-xl font-semibold text-gray-700 mb-4">AI Auto-Replies Toggle (Granular)</h3>
        <div className="flex items-center mb-3">
          <input type="checkbox" id="enableCommentReplies" className="form-checkbox h-5 w-5 text-blue-600 rounded" defaultChecked />
          <label htmlFor="enableCommentReplies" className="ml-2 text-gray-700">Enable auto-replies for Comments</label>
        </div>
        <div className="flex items-center mb-3">
          <input type="checkbox" id="enableInboxReplies" className="form-checkbox h-5 w-5 text-blue-600 rounded" defaultChecked />
          <label htmlFor="enableInboxReplies" className="ml-2 text-gray-700">Enable auto-replies for Inbox Messages</label>
        </div>
        <div className="flex items-center">
          <input type="checkbox" id="enableSpecificPostReplies" className="form-checkbox h-5 w-5 text-blue-600 rounded" />
          <label htmlFor="enableSpecificPostReplies" className="ml-2 text-gray-700">Enable auto-replies for specific Posts (Manage Posts)</label>
        </div>
      </div>
    </div>
  );
};

export default AISettingsComponent;
