// src/components/sections/SuperAdminBlogModeration.tsx
"use client";
import React, { useEffect, useState } from "react";
import { Eye, CheckCircle, XCircle } from "lucide-react";
import Image from "next/image";
import BlogTableSkeleton from "@/components/Dashboard/Loader/BlogTableSkeleton";
interface Blog {
  id: string;
  email: string;
  title: string;
  description: string;
  status: "Pending" | "Accepted" | "Denied";
  photo?: string;
}

// const initialBlogs: Blog[] = [
//   {
//     id: "1",
//     email: "author@example.com",
//     title: "Sunset",
//     content:
//       "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
//     status: "Pending",
//     image: "/blog1.png",
//   },
//   {
//     id: "2",
//     email: "writer@example.com",
//     title: "React Tips and Tricks",
//     content:
//       "Description, in its core, is the act of using words to portray a person, place, object, or idea, aiming to create a mental image for the reader or listener. It involves detailing characteristics, features, or qualities to help someone",
//     status: "Pending",
//     image: "/blog1.png",
//   },
// ];

const SuperAdminBlogModeration: React.FC = () => {
  // const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [initialBlogList, setInitialBlogList] = useState([]);
  useEffect(() => {
    getBlogList();
  }, []);

  const getBlogList = async () => {
    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/blog/get-all-blog`
    );
    try {
      const response = await fetch(url.toString(), {
        method: "GET",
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
      // console.log("User List", data);
      // setInitialUserList(data?.data);
      setInitialBlogList(data?.data);
      setIsLoading(false);
      // setCurrentPage(1);
    } catch (error) {
      setIsLoading(false);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };

  const handleView = (userId: string) => {
    const user = initialBlogList.find((u) => u._id === userId);
    setSelectedBlog(user || null);
    setIsModalOpen(true);
  };

  const handleAccept = (id: string) => {
    setBlogs((prev) =>
      prev.map((blog) =>
        blog.id === id ? { ...blog, status: "Accepted" } : blog
      )
    );
  };

  const handleDeny = (id: string) => {
    setBlogs((prev) =>
      prev.map((blog) =>
        blog.id === id ? { ...blog, status: "Denied" } : blog
      )
    );
  };

  const handleCloseModal = () => {
    setSelectedBlog(null);
    setIsModalOpen(false);
  };
  const [changeStatusList, setChangeStatusList] = useState();

  const changeStatus = async (id) => {
    // Build URL with query parameters

    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/blog/change-blog-status`
    );
    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ blogId: id }),
        credentials: "include", // correct placement
      });

      if (!response.ok) {
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("Status", data.data);
      // setInitialUserList(data?.data);
      getBlogList();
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
  const totalPages = Math.ceil(initialBlogList.length / userPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstPost = indexOfLastUser - userPerPage;
  const currentPosts = initialBlogList.slice(indexOfFirstPost, indexOfLastUser); // Posts for the current page
  // Function to navigate to a specific page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Blog Moderation Panel
      </h2>
      {isLoading ? (
        <>
          <BlogTableSkeleton />
        </>
      ) : (
        <>
          {initialBlogList.length > 0 ? (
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
                        Title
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
                        key={data._id}
                        className="border-t hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-4 py-2">{data?.email}</td>
                        <td className="px-4 py-2">{data?.title}</td>
                        <td className="px-4 py-2">
                          <span
                            className={`px-2 py-1 text-xs rounded-full font-semibold ${
                              data.isApproved === true ||
                              data.isApproved === "Accepted"
                                ? "bg-green-100 text-green-800"
                                : data.isApproved === false ||
                                  data.isApproved === "Denied"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {data.isApproved === true ||
                            data.isApproved === "Accepted"
                              ? "Accepted"
                              : data.isApproved === false ||
                                data.isApproved === "Denied"
                              ? "Denied"
                              : data.isApproved}
                          </span>
                        </td>
                        <td className="px-4 py-2 flex flex-wrap gap-2">
                          <button
                            onClick={() => handleView(data._id)}
                            className="flex items-center justify-center w-full md:w-auto bg-sky-100 text-sky-700 hover:bg-sky-200 px-3 py-1 text-xs font-semibold rounded-md transition-colors"
                          >
                            <Eye className="w-4 h-4" /> View
                          </button>
                          <button
                            onClick={() => changeStatus(data._id)}
                            className="flex items-center gap-1 text-green-700 hover:bg-green-100 px-3 py-1 rounded text-xs"
                          >
                            <CheckCircle className="w-4 h-4" /> Change Status
                          </button>
                          {/* <button
                    onClick={() => changeStatus(data._id)}
                    className="flex items-center gap-1 text-red-700 hover:bg-red-100 px-3 py-1 rounded text-xs"
                  >
                    <XCircle className="w-4 h-4" /> Deny
                  </button> */}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* Pagination Controls */}
                {initialBlogList.length > userPerPage && (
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
              <p className="text-gray-500 text-center py-8">No Blog found.</p>
            </>
          )}{" "}
        </>
      )}

      {/* View Blog Modal */}
      {isModalOpen && selectedBlog && (
        <div className="fixed inset-0 z-50 p-6 flex items-center justify-center bg-black bg-opacity-40 ">
          <div className="bg-white rounded-xl shadow-xl  w-full mx-4 animate-fadeIn relative max-w-4xl max-h-[90vh] flex flex-col transition-transform duration-300 overflow-y-auto flex-grow">
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {selectedBlog.title}
              </h3>

              {selectedBlog?.photo && (
                <Image
                  src={`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/uploads/${selectedBlog?.photo}`}
                  className="w-full rounded-md mb-4 object-cover max-h-64"
                  width={800}
                  height={800}
                  alt={selectedBlog.title}
                />
              )}

              <div className="flex justify-between text-sm text-gray-500 mb-3">
                <span>By: {selectedBlog.username}</span>
                <span>
                  Date:{" "}
                  {selectedBlog?.updatedAt
                    ? new Date(selectedBlog.updatedAt).toLocaleString(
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
                {selectedBlog.description}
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

export default SuperAdminBlogModeration;
