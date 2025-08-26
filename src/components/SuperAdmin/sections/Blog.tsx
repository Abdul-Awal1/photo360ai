// src/components/sections/SuperAdminBlogModeration.tsx
"use client";
import React, { useEffect, useState, useRef } from "react";
import { Eye, CheckCircle, XCircle, PlusCircle } from "lucide-react";
import Image from "next/image";
import BlogTableSkeleton from "@/components/Dashboard/Loader/BlogTableSkeleton";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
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
  const openModal = () => setIsModalOpen(true);
  // State to manage closing animation for the modal
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [initialPosts, setInitialPosts] = useState([]);
  const [modalImageFile, setModalImageFile] = useState(null);
  const [modalError, setModalError] = useState("");
  const [modalEmail, setModalEmail] = useState("");
  const [modalUsername, setModalUsername] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalDescription, setModalDescription] = useState("");
  const [modalImageSrc, setModalImageSrc] = useState(null); // Stores the base64 encoded image for modal

  const handleSubmitModal = (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Basic validation for email
    if (!modalEmail) {
      setModalError("Email is a required field.");
      return;
    } else if (!modalUsername) {
      setModalError("User Name is a required field.");
      return;
    } else if (!modalTitle) {
      setModalError("Blog Title is a required field.");
      return;
    } else if (!modalDescription) {
      setModalError("Description is a required field.");
      return;
    }
    // const file1 = base64toFile(avatarUrl.current, file.name, file.type);
    // Call the POST API using Axios to upload the photo
    const formData = new FormData();
    formData.append("email", modalEmail);
    formData.append("username", modalUsername);
    formData.append("title", modalTitle);
    formData.append("description", modalDescription);
    formData.append("photo", modalImageFile); // MUST be a File object

    fetch(`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/blog/add-blog`, {
      method: "POST",
      body: formData,
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) {
          // Parse the error response body
          const errorData = await response.json();
          throw { status: response.status, data: errorData };
        }
        return response.json();
      })
      .then((data) => {
        // console.log("reload test", data);
        if (data.status === 200) {
          setIsLoading(false);
          getBlogList();
          setCurrentPage(1);
          setModalEmail("");
          setModalUsername("");
          setModalTitle("");
          setModalDescription("");
          setModalImageSrc(null);
          setModalError("");
          handleCloseModal();

          toast.success(data.message || "Blog added successfully!");
        } else {
          toast.error(data.message || "Failed to add blog");
        }
      })
      .catch((error) => {
        // console.error("Error object caught:", error);

        if (error.data && error.data.error) {
          // Shows the backend validation error
          toast.error(error.data.error);
        } else if (error.data && error.data.message) {
          toast.error(error.data.message);
        } else if (error.message) {
          toast.error(error.message);
        } else {
          toast.error("Failed to add blog");
        }
      });
  };
  const fileInputRef = useRef(null);
  const triggerFileSelectModal = () => fileInputRef.current.click();
  // Handles file selection and validation for the cover photo in the modal
  const handleFileSelectModal = (e) => {
    setModalError(""); // Clear previous errors
    const file = e.target.files[0];
    if (!file) return; // No file selected

    const allowedTypes = ["image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
      setModalError("Invalid file type. Please select a JPG or PNG image.");
      return;
    }

    const maxSizeInBytes = 2 * 1024 * 1024; // 2MB limit
    if (file.size > maxSizeInBytes) {
      setModalError("File is too large. Maximum size is 2MB.");
      return;
    }
    setModalImageFile(file); // <- Save actual file
    const reader = new FileReader();
    reader.onload = () => {
      setModalImageSrc(reader.result); // Set the image source to the base64 string
    };
    reader.readAsDataURL(file); // Read file as a data URL
  };
  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Blog Moderation Panel
        </h2>

        <button
          onClick={openModal}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
        >
          <PlusCircle className="w-5 h-5" />
          Write a Blog
        </button>
        {isModalOpen && (
          <div
            className={`fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity duration-300 ${
              isModalOpen ? "opacity-100" : "opacity-0"
            } ${isModalClosing ? "opacity-0" : ""}`}
          >
            <div
              className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-full flex flex-col transition-transform duration-300 ${
                isModalOpen ? "scale-100" : "scale-95"
              } ${isModalClosing ? "scale-95" : ""}`}
            >
              <div className="flex justify-between items-center p-5 border-b bg-gray-50 rounded-t-xl">
                <h2 className="text-2xl font-bold text-gray-800">
                  Create a New Blog Post
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-800 text-3xl transition-colors"
                >
                  &times;
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto">
                {modalError && (
                  <div
                    className="bg-red-100 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-md relative mb-6"
                    role="alert"
                  >
                    {modalError}
                  </div>
                )}

                <form
                  onSubmit={handleSubmitModal}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-lg text-center bg-gray-50 h-full">
                    {modalImageSrc ? (
                      <div className="w-full">
                        <img
                          src={modalImageSrc}
                          alt="Cover preview"
                          className="w-full h-auto object-cover mx-auto rounded-md mb-4 max-h-64"
                        />
                        {/* <p className="text-sm text-gray-600 mb-4">
                        A cropper tool would be implemented here to finalize the
                        image.
                      </p> */}
                      </div>
                    ) : (
                      <div className="text-gray-500 flex flex-col items-center justify-center h-full">
                        <svg
                          className="w-16 h-16 text-gray-400 mb-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          ></path>
                        </svg>
                        <p className="font-semibold">Add a cover photo</p>
                        <p className="text-xs">(JPG/PNG, max 2MB)</p>
                      </div>
                    )}
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelectModal}
                      accept="image/png, image/jpeg, image/jpg"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={triggerFileSelectModal}
                      className="mt-4flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                    >
                      {modalImageSrc ? "Change Photo" : "Upload Photo"}
                    </button>
                  </div>

                  <div className="space-y-5">
                    <input
                      type="email"
                      placeholder="Email (required)"
                      value={modalEmail}
                      onChange={(e) => setModalEmail(e.target.value)}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                    <input
                      type="text"
                      placeholder="Username (required)"
                      required
                      value={modalUsername}
                      onChange={(e) => setModalUsername(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                    <input
                      type="text"
                      placeholder="Blog Title (required)"
                      required
                      value={modalTitle}
                      onChange={(e) => setModalTitle(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                    <textarea
                      placeholder="Blog Description (required)"
                      value={modalDescription}
                      required
                      onChange={(e) => setModalDescription(e.target.value)}
                      rows="6"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    ></textarea>
                  </div>

                  <div className="md:col-span-2 flex justify-end pt-4">
                    <button
                      type="submit"
                      className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                    >
                      Publish Blog
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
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
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
};

export default SuperAdminBlogModeration;
