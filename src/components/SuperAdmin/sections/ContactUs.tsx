"use client";
import React, { useEffect, useState } from "react";
import { Eye, Reply } from "lucide-react";

interface ContactMessage {
  id: string;
  email: string;
  username: string;
  subject: string;
  message: string;
  status: "Reply" | "Replied";
}

const initialContacts: ContactMessage[] = [
  {
    id: "1",
    email: "johndoe@example.com",
    username: "John Doe",
    subject: "Partnership Opportunity",
    message: "Hi, I'm interested in partnering with your platform...",
    status: "Reply",
  },
  {
    id: "2",
    email: "janedoe@example.com",
    username: "Jane Doe",
    subject: "Bug Report",
    message: "There is a bug in your dashboard that logs me out unexpectedly.",
    status: "Reply",
  },
];

const ContactUsModeration: React.FC = () => {
  const [contacts, setContacts] = useState<ContactMessage[]>(initialContacts);
  const [selectedContact, setSelectedContact] = useState<ContactMessage | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [initialContactList, setInitialContactList] = useState([]);

  const handleView = (contact: ContactMessage) => {
    setSelectedContact(contact);
    setIsModalOpen(true);
  };

  const handleReply = (id: string) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Replied" } : c))
    );
  };

  const handleCloseModal = () => {
    setSelectedContact(null);
    setIsModalOpen(false);
  };

  useEffect(() => {
    getSuperAdminContactList();
  }, []);

  const getSuperAdminContactList = async () => {
    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/contact-us/get-all-contact-us-messages`
    );
    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // correct placement
        // No body in GET requests
      });

      if (!response.ok) {
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("User List", data);
      // setInitialUserList(data?.data);
      setInitialContactList(data?.data);
      setIsLoading(false);
      // setCurrentPage(1);
    } catch (error) {
      setIsLoading(false);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };

  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">Email</th>
              <th className="px-4 py-3 font-medium text-gray-600">Username</th>
              <th className="px-4 py-3 font-medium text-gray-600">Subject</th>
              <th className="px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr
                key={contact.id}
                className="border-t hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-2">{contact.email}</td>
                <td className="px-4 py-2">{contact.username}</td>
                <td className="px-4 py-2">{contact.subject}</td>

                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 text-xs rounded-full font-semibold ${
                      contact.status === "Replied"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {contact.status}
                  </span>
                </td>
                <td className="px-4 py-2 flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleView(contact)}
                    className="flex items-center gap-1 text-blue-700 hover:bg-blue-100 px-3 py-1 rounded text-xs"
                  >
                    <Eye className="w-4 h-4" /> View
                  </button>
                  <button
                    onClick={() => handleReply(contact.id)}
                    disabled={contact.status === "Replied"}
                    className={`flex items-center gap-1 ${
                      contact.status === "Replied"
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-green-700 hover:bg-green-100"
                    } px-3 py-1 rounded text-xs`}
                  >
                    <Reply className="w-4 h-4" /> Done
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && selectedContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 animate-fadeIn relative">
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {selectedContact.subject}
              </h3>
              <div className="mb-4 text-sm text-gray-500 flex justify-between">
                <span>
                  By: {selectedContact.username} ({selectedContact.email})
                </span>
                <span>
                  Date:{" "}
                  {new Date().toLocaleString(undefined, {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </span>
              </div>
              <p className="text-gray-700 text-sm whitespace-pre-line">
                {selectedContact.message}
              </p>

              <div className="mt-6 text-right">
                <button
                  onClick={handleCloseModal}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm rounded-md"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactUsModeration;
