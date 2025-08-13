"use client";
import React, { useEffect, useState } from "react";
import { Eye, Reply } from "lucide-react";
import SkeletonContactUsloader from "@/components/Dashboard/Loader/SkeletonContactUsloader";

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
  // const [contacts, setContacts] = useState<ContactMessage[]>(initialContacts);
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

  // const handleReply = (id: string) => {
  //   setContacts((prev) =>
  //     prev.map((c) => (c.id === id ? { ...c, status: "Replied" } : c))
  //   );
  // };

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
  // Pagination State and Logic
  const [currentPage, setCurrentPage] = useState(1); // Current page number
  const userPerPage = 10; // Number of posts to display per page
  const totalPages = Math.ceil(initialContactList.length / userPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstPost = indexOfLastUser - userPerPage;
  const currentPosts = initialContactList.slice(
    indexOfFirstPost,
    indexOfLastUser
  ); // Posts for the current page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  return (
    <>
      <div className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
        {isLoading ? (
          <>
            <SkeletonContactUsloader />
          </>
        ) : (
          <>
            {" "}
            {initialContactList.length > 0 ? (
              <>
                {" "}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 font-medium text-gray-600">
                          Email
                        </th>
                        <th className="px-4 py-3 font-medium text-gray-600">
                          Username
                        </th>
                        <th className="px-4 py-3 font-medium text-gray-600">
                          Subject
                        </th>
                        <th className="px-4 py-3 font-medium text-gray-600">
                          Status
                        </th>
                        <th className="px-4 py-3 font-medium text-gray-600">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentPosts.map((data) => (
                        <tr
                          key={data.id}
                          className="border-t hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-4 py-2">{data.email}</td>
                          <td className="px-4 py-2">{data.name}</td>
                          <td className="px-4 py-2">{data.subject}</td>

                          <td className="px-4 py-2">
                            <span
                              className={`px-2 py-1 text-xs rounded-full font-semibold ${
                                data.isReplied
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {data.isReplied ? "Replied" : "Reply"}
                            </span>
                          </td>
                          <td className="px-4 py-2 flex gap-2 flex-wrap">
                            <button
                              onClick={() => handleView(data)}
                              className="flex items-center justify-center w-full md:w-auto bg-sky-100 text-sky-700 hover:bg-sky-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                            >
                              <Eye className="w-4 h-4" /> View
                            </button>
                            <button
                              // onClick={() => handleReply(contact.id)}
                              disabled={data.status === "Replied"}
                              className={`flex items-center gap-1 ${
                                data.status === "Replied"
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
                  {/* Pagination Controls */}
                  {initialContactList.length > userPerPage && (
                    <div className="flex justify-center mt-16 space-x-2 flex-wrap">
                      <button
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                          currentPage === 1
                            ? "opacity-50 cursor-not-allowed bg-gray-200"
                            : "hover:bg-blue-100 border-blue-400"
                        }`}
                      >
                        Previous
                      </button>

                      {[...Array(totalPages)].map((_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => goToPage(i + 1)}
                          className={`px-4 py-2 rounded-md border transition-colors ${
                            currentPage === i + 1
                              ? "bg-blue-600 text-white border-blue-600"
                              : "text-blue-600 hover:bg-blue-100 border-blue-400"
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}

                      <button
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                          currentPage === totalPages
                            ? "opacity-50 cursor-not-allowed bg-gray-200"
                            : "hover:bg-blue-100 border-blue-400"
                        }`}
                      >
                        Next
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {" "}
                <p className="text-gray-500 text-center py-8">
                  No Contact found.
                </p>
              </>
            )}
          </>
        )}

        {/* Modal */}
        {isModalOpen && selectedContact && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-xl shadow-xl  w-full mx-4 animate-fadeIn relative max-w-4xl max-h-[90vh] flex flex-col transition-transform duration-300 overflow-y-auto flex-grow">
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
                  <span>By:{selectedContact.email}</span>
                  <span>
                    Date:{" "}
                    {selectedContact?.updatedAt
                      ? new Date(selectedContact.updatedAt).toLocaleString(
                          undefined,
                          {
                            dateStyle: "short",
                            timeStyle: "short",
                          }
                        )
                      : "N/A"}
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
    </>
  );
};

export default ContactUsModeration;
