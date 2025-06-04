// --- /components/dashboard/InboxAutomation.tsx ---
import React from 'react';

// Define the types for AI settings and FAQ entries
interface AiSettings {
  inboxAutoReply: boolean;
  defaultReplyTone: string;
  escalationTrigger: string;
  escalationMessage: string;
}

interface Faq {
  id: number;
  question: string;
  answer: string;
}

// Define the props for the component
interface InboxAutomationProps {
  aiSettings?: AiSettings;
  setAiSettings?: React.Dispatch<React.SetStateAction<AiSettings>>;
  faqs?: Faq[];
  setFaqs?: React.Dispatch<React.SetStateAction<Faq[]>>;
}

const InboxAutomation: React.FC<InboxAutomationProps> = ({ aiSettings, setAiSettings, faqs, setFaqs }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Inbox Message Automation</h2>

      {/* Overall Settings */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Overall Settings</h3>
        <div className="flex items-center mb-4">
          <label htmlFor="inboxAutoReply" className="flex-grow text-gray-700">Global Auto-Reply for Inbox:</label>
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
        <div className="mb-4">
          <label htmlFor="inboxReplyStyle" className="block text-gray-700 text-sm font-bold mb-2">Default AI Response Style:</label>
          <select
            id="inboxReplyStyle"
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
      </div>

      {/* Business Info & FAQs */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Business Info & FAQs (Knowledge Base)</h3>
        <div className="mb-4">
          <label htmlFor="businessInfo" className="block text-gray-700 text-sm font-bold mb-2">General Business Information:</label>
          <textarea
            id="businessInfo"
            rows={5}
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Enter general business details like pricing, availability, hours, location, services, etc. This will inform the AI's answers."
            defaultValue="Our business operates from 9 AM to 5 PM, Monday to Friday. We offer a range of digital marketing services including SEO, social media management, and content creation." // Use defaultValue for uncontrolled or manage with state
          ></textarea>
        </div>

        <h4 className="text-lg font-semibold text-gray-700 mb-3">FAQ Entries:</h4>
        {/* {faqs.map(faq => (
          <div key={faq.id} className="bg-gray-50 p-4 rounded-lg mb-3 border border-gray-200">
            <div className="mb-2">
              <label className="block text-gray-700 text-sm font-bold mb-1">Question (User Intent):</label>
              <input
                type="text"
                className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                defaultValue={faq.question}
                readOnly
              />
            </div>
            <div className="mb-2">
              <label className="block text-gray-700 text-sm font-bold mb-1">Answer (AI Reply):</label>
              <textarea
                rows={2}
                className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
                defaultValue={faq.answer}
                readOnly
              ></textarea>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => alert(`Editing FAQ: ${faq.question}`)}
                className="text-indigo-600 hover:text-indigo-900 mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => setFaqs(faqs.filter(f => f.id !== faq.id))}
                className="text-red-600 hover:text-red-900"
              >
                Delete
              </button>
            </div>
          </div>
        ))} */}
        <button
          onClick={() => alert("Adding new FAQ...")}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 ease-in-out"
        >
          Add New FAQ
        </button>
      </div>

      {/* Human Escalation Settings */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Human Escalation Settings</h3>
        <div className="mb-4">
          <label htmlFor="escalationTrigger" className="block text-gray-700 text-sm font-bold mb-2">Escalation Trigger:</label>
          <select
            id="escalationTrigger"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.escalationTrigger}
            // onChange={(e) => setAiSettings({ ...aiSettings, escalationTrigger: e.target.value })}
          >
            <option>Keywords detected</option>
            <option>AI cannot answer</option>
            <option>User explicitly requests human</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="escalationMessage" className="block text-gray-700 text-sm font-bold mb-2">Escalation Message to User:</label>
          <textarea
            id="escalationMessage"
            rows={3}
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            // value={aiSettings.escalationMessage}
            // onChange={(e) => setAiSettings({ ...aiSettings, escalationMessage: e.target.value })}
            placeholder="e.g., 'Our team will get back to you shortly.'"
          ></textarea>
        </div>
        <div className="mb-4">
          <label htmlFor="notificationMethod" className="block text-gray-700 text-sm font-bold mb-2">Notification Method for Admin:</label>
          <select
            id="notificationMethod"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          >
            <option>Email</option>
            <option>Internal Dashboard Notification</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="escalationContact" className="block text-gray-700 text-sm font-bold mb-2">Escalation Contact Info (Email/Link):</label>
          <input
            type="text"
            id="escalationContact"
            className="shadow border rounded-lg w-full py-2 px-3 text-gray-700"
            placeholder="support@example.com"
          />
        </div>
      </div>
    </div>
  );
};

export default InboxAutomation;
