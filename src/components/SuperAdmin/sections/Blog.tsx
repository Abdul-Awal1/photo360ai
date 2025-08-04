// src/components/sections/SuperAdminBlogModeration.tsx
"use client";
import React, { useEffect, useState } from "react";
import { Eye, CheckCircle, XCircle } from "lucide-react";

interface Blog {
  id: string;
  email: string;
  title: string;
  content: string;
  status: "Pending" | "Accepted" | "Denied";
  image?: string;
}

const initialBlogs: Blog[] = [
  {
    id: "1",
    email: "author@example.com",
    title: "Sunset",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    status: "Pending",
    image: "/blog1.png",
  },
  {
    id: "2",
    email: "writer@example.com",
    title: "React Tips and Tricks",
    content:
      "Description, in its core, is the act of using words to portray a person, place, object, or idea, aiming to create a mental image for the reader or listener. It involves detailing characteristics, features, or qualities to help someone",
    status: "Pending",
    image: "/blog1.png",
  },
];

const SuperAdminBlogModeration: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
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
        // No body in GET requests
      });

      if (!response.ok) {
        setIsLoading(false);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("User List", data.data);
      // setInitialUserList(data?.data);
      setInitialBlogList(data?.data);
      setIsLoading(false);
      // setCurrentPage(1);
    } catch (error) {
      setIsLoading(false);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };

  const handleView = (blog: Blog) => {
    setSelectedBlog(blog);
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

  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Blog Moderation Panel
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">Email</th>
              <th className="px-4 py-3 font-medium text-gray-600">Title</th>
              <th className="px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {initialBlogList.map((data) => (
              <tr
                key={data._id}
                className="border-t hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-2">{data?.email}</td>
                <td className="px-4 py-2">{data?.title}</td>
                {/* <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 text-xs rounded-full font-semibold ${
                      blog.status === "Accepted"
                        ? "bg-green-100 text-green-800"
                        : blog.status === "Denied"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {blog.status}
                  </span>
                </td> */}
                <td className="px-4 py-2 flex flex-wrap gap-2">
                  <button
                    onClick={() => handleView(blog)}
                    className="flex items-center gap-1 text-sky-700 hover:bg-sky-100 px-3 py-1 rounded text-xs"
                  >
                    <Eye className="w-4 h-4" /> View
                  </button>
                  <button
                    onClick={() => handleAccept(blog.id)}
                    className="flex items-center gap-1 text-green-700 hover:bg-green-100 px-3 py-1 rounded text-xs"
                  >
                    <CheckCircle className="w-4 h-4" /> Accept
                  </button>
                  <button
                    onClick={() => handleDeny(blog.id)}
                    className="flex items-center gap-1 text-red-700 hover:bg-red-100 px-3 py-1 rounded text-xs"
                  >
                    <XCircle className="w-4 h-4" /> Deny
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Blog Modal */}
      {isModalOpen && selectedBlog && (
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
                {selectedBlog.title}
              </h3>

              {selectedBlog.image && (
                <img
                  src={selectedBlog.image}
                  alt="Blog Banner"
                  className="w-full rounded-md mb-4 object-cover max-h-64"
                />
              )}

              <div className="flex justify-between text-sm text-gray-500 mb-3">
                <span>By: {selectedBlog.email}</span>
                <span>
                  Date:{" "}
                  {new Date().toLocaleString(undefined, {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </span>
              </div>

              <p className="text-gray-700 text-sm whitespace-pre-line">
                {selectedBlog.content}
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
