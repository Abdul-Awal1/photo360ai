// src/components/sections/AnnouncementsSection.tsx
"use client"; // This directive is crucial because we use React Hooks (useState)

import React, { useState } from 'react'; // Import useState
import Card from '../ui/Card';
// import Card from '../../ui/Card';

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: string;
  audience: string;
  postedBy: string;
  date: string;
}

interface AnnouncementsSectionProps {
  announcements?: Announcement[];
  setAnnouncements?: React.Dispatch<React.SetStateAction<Announcement[]>>;
}

const AnnouncementsSection: React.FC<AnnouncementsSectionProps> = ({ announcements, setAnnouncements }) => {
  // 1. Declare state for the new announcement form inputs
  const [newAnnouncementFormData, setNewAnnouncementFormData] = useState<Announcement>({
    id: '', // ID will be generated when adding
    title: '',
    content: '',
    type: 'info', // Default type
    audience: 'All Users', // Default audience
    postedBy: 'Superadmin', // Default postedBy user
    date: new Date().toISOString().split('T')[0], // Default current date
  });

  // Handle changes in form inputs
  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setNewAnnouncementFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle adding a new announcement
  // const handleAddAnnouncement = () => {
  //   if (!newAnnouncementFormData.title || !newAnnouncementFormData.content) {
  //     alert('Please fill in both the Title and Content for the announcement.');
  //     return;
  //   }

  //   const finalNewAnnouncement: Announcement = {
  //     ...newAnnouncementFormData,
  //     id: `annc-${Date.now()}`, // Generate a unique ID
  //     date: new Date().toISOString().split('T')[0], // Ensure current date on add
  //   };

  //   setAnnouncements((prevAnnouncements) => [...prevAnnouncements, finalNewAnnouncement]);
  //   alert('Announcement added successfully!');

  //   // Reset the form after adding
  //   setNewAnnouncementFormData({
  //     id: '',
  //     title: '',
  //     content: '',
  //     type: 'info',
  //     audience: 'All Users',
  //     postedBy: 'Superadmin',
  //     date: new Date().toISOString().split('T')[0],
  //   });
  // };

  // // Handle deleting an announcement
  // const handleDeleteAnnouncement = (id: string) => {
  //   if (window.confirm('Are you sure you want to delete this announcement?')) {
  //     setAnnouncements((prevAnnouncements) =>
  //       prevAnnouncements.filter((annc) => annc.id !== id)
  //     );
  //     alert('Announcement deleted.');
  //   }
  // };

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Announcements</h2>

      {/* Form to create a new announcement */}
      <div className="mb-8 p-6 bg-blue-50 border border-blue-200 rounded-lg shadow-inner">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">Create New Announcement</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              id="title"
              name="title" // Crucial for handleFormChange
              value={newAnnouncementFormData.title}
              onChange={handleFormChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g., Scheduled Maintenance"
            />
          </div>
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
            <textarea
              id="content"
              name="content" // Crucial for handleFormChange
              value={newAnnouncementFormData.content}
              onChange={handleFormChange}
              rows={3}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Details about the announcement..."
            ></textarea>
          </div>
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700">Type</label>
            <select
              id="type"
              name="type" // Crucial for handleFormChange
              value={newAnnouncementFormData.type}
              onChange={handleFormChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="info">Info</option>
              <option value="update">Update</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div>
            <label htmlFor="audience" className="block text-sm font-medium text-gray-700">Audience</label>
            <select
              id="audience"
              name="audience" // Crucial for handleFormChange
              value={newAnnouncementFormData.audience}
              onChange={handleFormChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="All Users">All Users</option>
              <option value="All Tenants">All Tenants</option>
              <option value="Superadmins">Superadmins</option>
            </select>
          </div>
          <button
            // onClick={handleAddAnnouncement}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md"
          >
           Post Announcement
          </button>
        </div>
      </div>
      {/* End form */}

      <h3 className="text-xl font-bold text-gray-800 mb-4">Existing Announcements</h3>
      <div className="space-y-4">
        {/* {announcements.length === 0 ? (
          <p className="text-center text-gray-500">No announcements yet.</p>
        ) : (
          announcements.map((annc) => (
            <div key={annc.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-800">{annc.title}</h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold
                  ${
                    annc.type === 'info'
                      ? 'bg-blue-100 text-blue-800'
                      : annc.type === 'update'
                      ? 'bg-purple-100 text-purple-800'
                      : annc.type === 'warning'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {annc.type}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">{annc.content}</p>
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Audience: {annc.audience}</span>
                <span>
                  Posted by: {annc.postedBy} on {annc.date}
                </span>
                <button
                  onClick={() => handleDeleteAnnouncement(annc.id)}
                  className="text-red-600 hover:text-red-900 ml-4"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )} */}
      </div>
    </Card>
  );
};

export default AnnouncementsSection;