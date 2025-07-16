"use client";

import { PlusCircle } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SkeletonList from "../Dashboard/Loader/SkeletonList";
import Link from "next/link";
const Blog = () => {
  // State for mobile navigation menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // State for the blog writer modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalEmail, setModalEmail] = useState("");
  const [modalUsername, setModalUsername] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalDescription, setModalDescription] = useState("");
  const [modalImageSrc, setModalImageSrc] = useState(null); // Stores the base64 encoded image for modal
  const [modalError, setModalError] = useState(""); // Stores validation errors for modal
  const fileInputRef = useRef(null); // Ref for the hidden file input in modal

  // State to manage closing animation for the modal
  const [isModalClosing, setIsModalClosing] = useState(false);

  // Firebase Auth and Firestore instances
  const [auth, setAuth] = useState(null);
  const [db, setDb] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [initialPosts, setInitialPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initial hardcoded blog posts
  // const initialPosts = [
  //   {
  //     id: 1,
  //     title: "How AI is Transforming Your Facebook Page Management",
  //     excerpt:
  //       "Leverage the power of AI to save time and effort in managing your Facebook page. Learn about automated replies, negative comment detection, and more.",
  //     imageUrl: "https://placehold.co/600x400/AED6F1/000000?text=AI+Management",
  //     author: "Reply Master Team",
  //     date: "2025-06-15",
  //   },
  //   {
  //     id: 2,
  //     title: "Why Instant Customer Response Matters for Your Business",
  //     excerpt:
  //       "In today's fast-paced digital world, immediacy is key. Discover how quick responses improve customer satisfaction and retention.",
  //     imageUrl:
  //       "https://placehold.co/600x400/D4EFDF/000000?text=Customer+Response",
  //     author: "John Doe",
  //     date: "2025-06-10",
  //   },
  //   {
  //     id: 3,
  //     title: "Handling Negative Comments: How AI Can Help",
  //     excerpt:
  //       "Dealing with negative feedback can be challenging. Learn how our AI helps protect your brand and resolve issues quickly.",
  //     imageUrl:
  //       "https://placehold.co/600x400/FADBD8/000000?text=Negative+Comments",
  //     author: "Jane Smith",
  //     date: "2025-06-05",
  //   },
  //   {
  //     id: 4,
  //     title: "Boost Your Facebook Engagement: AI's Secret Tips",
  //     excerpt:
  //       "Looking for more engagement on your Facebook page? Utilize AI-powered strategies that can increase the reach and impact of your posts.",
  //     imageUrl:
  //       "https://placehold.co/600x400/D6DBDF/000000?text=Engagement+Tips",
  //     author: "Reply Master Team",
  //     date: "2025-05-30",
  //   },
  //   {
  //     id: 5,
  //     title: "Part 2: Optimizing Your Social Media Strategy with AI Tools",
  //     excerpt:
  //       "A deeper dive into using AI tools to enhance your social media presence. From analytics to content generation.",
  //     imageUrl:
  //       "https://placehold.co/600x400/C39BD3/000000?text=Social+Media+AI",
  //     author: "Ahmed Chowdhury",
  //     date: "2025-05-25",
  //   },
  //   {
  //     id: 6,
  //     title: "Future of Customer Service: Automated and Personalized",
  //     excerpt:
  //       "The future of customer service is closer than you think. Explore how AI enables personalized and efficient support.",
  //     imageUrl: "https://placehold.co/600x400/A2D9CE/000000?text=Future+CS",
  //     author: "Farzana Begum",
  //     date: "2025-05-20",
  //   },
  // ];

  const [blogPosts, setBlogPosts] = useState(initialPosts); // State to hold current blog posts

  // Pagination State and Logic
  const [currentPage, setCurrentPage] = useState(1); // Current page number
  const postsPerPage = 3; // Number of posts to display per page
  const totalPages = Math.ceil(initialPosts.length / postsPerPage); // Calculate total pages
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = initialPosts.slice(indexOfFirstPost, indexOfLastPost); // Posts for the current page

  // Function to navigate to a specific page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Handlers for mobile menu and modal
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const openModal = () => setIsModalOpen(true);

  // Handles the closing of the modal with a delay for animation
  const handleCloseModal = () => {
    setIsModalClosing(true);
    setTimeout(() => {
      setIsModalClosing(false);
      setIsModalOpen(false);
      // Reset modal form fields and close the modal
      setModalEmail("");
      setModalUsername("");
      setModalTitle("");
      setModalDescription("");
      setModalImageSrc(null);
      setModalError("");
    }, 300); // Matches the CSS transition duration
  };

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

    const reader = new FileReader();
    reader.onload = () => {
      setModalImageSrc(reader.result); // Set the image source to the base64 string
    };
    reader.readAsDataURL(file); // Read file as a data URL
  };

  // Programmatically triggers the hidden file input click in the modal
  const triggerFileSelectModal = () => fileInputRef.current.click();

  // Handles the submission of the blog post form in the modal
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

    fetch(`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/blog/add-blog`, {
      method: "POST",
      //credentials: "include", // correct placement
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: modalEmail,
        username: modalUsername,
        title: modalTitle,
        description: modalDescription,
        photo:
          modalImageSrc ||
          `https://placehold.co/600x400/cccccc/000000?text=${modalTitle}`,
      }), // body must be a JSON string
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
        console.log("reload test", data);
        if (data.status === 200) {
          setIsLoading(true);
          getBlogPostList();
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
        console.error("Error object caught:", error);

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

    // // Create a new blog post object
    // const newPost = {
    //   title: modalTitle || "Untitled Post", // Default title if not provided
    //   excerpt: modalDescription || "No description provided.", // Default description
    //   imageUrl:
    //     modalImageSrc ||
    //     `https://placehold.co/600x400/cccccc/000000?text=${modalTitle}`, // Placeholder if no image
    //   author: modalUsername || "Anonymous", // Default author
    // };

    //addBlogPost(newPost); // Call the function to add the post to the main blogPosts state

    // Reset modal form fields and close the modal
    // setModalEmail("");
    // setModalUsername("");
    // setModalTitle("");
    // setModalDescription("");
    // setModalImageSrc(null);
    // setModalError("");
    // handleCloseModal();
  };

  useEffect(() => {
    if (modalError) {
      const timer = setTimeout(() => setModalError(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [modalError]);

  useEffect(() => {
    getBlogPostList();
  }, []);

  const getBlogPostList = async () => {
    // Build URL with query parameters
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/blog/get-all-blog-public`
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
      console.log("blog++", data?.data);
      setInitialPosts(data?.data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Error fetching post lists by pageId:", error);
    }
  };

  // Function to add a new blog post to the state (used by the modal)
  const addBlogPost = (post) => {
    const newPostWithIdAndDate = {
      ...post,
      id: Date.now(), // Unique ID based on timestamp
      date: new Date().toISOString().split("T")[0], // Current date in YYYY-MM-DD format
    };
    setBlogPosts([newPostWithIdAndDate, ...blogPosts]); // Add new post to the beginning of the list
    setCurrentPage(1); // Reset to the first page to show the newly added post
  };
  // State for the "Read More" blog post modal
  const [isReadMoreModalOpen, setIsReadMoreModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null); // Stores the post to display in the read more modal
  const [isReadMoreClosing, setIsReadMoreClosing] = useState(false); // State to manage closing animation for read more modal
  // --- "Read More" Modal Logic ---
  // Opens the "Read More" modal with the selected post data
  const handleReadMoreClick = (post) => {
    setSelectedPost(post);
    setIsReadMoreModalOpen(true);
    document.body.style.overflow = "hidden"; // Prevent scrolling
  };

  // Closes the "Read More" modal with animation
  const handleCloseReadMoreModal = () => {
    setIsReadMoreClosing(true);
    setTimeout(() => {
      setIsReadMoreClosing(false);
      setIsReadMoreModalOpen(false);
      setSelectedPost(null); // Clear selected post
      document.body.style.overflow = "unset"; // Restore scrolling
    }, 300); // Matches CSS transition duration
  };

  // Effect to control body scroll when read more modal is open/closed
  useEffect(() => {
    if (isReadMoreModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isReadMoreModalOpen]);
  return (
    <>
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            {/* Reply Master AI */}
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-58 h-8"
            />
          </Link>
          <Link
            href="/"
            className="text-sm lg:text-xl xl:text-xl text-white hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </nav>

      <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
        {/* Blog Writer Modal content (conditionally rendered) */}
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

        {isReadMoreModalOpen && selectedPost && (
          <div
            className={`fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity duration-300 ${
              isReadMoreModalOpen ? "opacity-100" : "opacity-0"
            } ${isReadMoreClosing ? "opacity-0" : ""}`}
          >
            <div
              className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transition-transform duration-300 ${
                isReadMoreModalOpen ? "scale-100" : "scale-95"
              } ${isReadMoreClosing ? "scale-95" : ""}`}
            >
              <div className="flex justify-between items-center p-5 border-b bg-gray-50 rounded-t-xl">
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedPost.title}
                </h2>
                <button
                  onClick={handleCloseReadMoreModal}
                  className="text-gray-400 hover:text-gray-800 text-3xl transition-colors"
                >
                  &times;
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto flex-grow">
                <img
                  src={selectedPost.photo}
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <div className="flex justify-between items-center text-gray-600 text-sm mb-4">
                  <span>By: {selectedPost.username}</span>
                  <span>
                    Date: {new Date(selectedPost.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {selectedPost.description}
                </p>
              </div>

              <div className="p-4 border-t bg-gray-50 rounded-b-xl flex justify-end">
                <button
                  onClick={handleCloseReadMoreModal}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Hero Section */}
        <section className="gradient-bg-hero text-white py-20 md:py-24 text-center rounded-b-3xl shadow-xl">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              Our Blog
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Latest insights, tips, and trends in AI-powered social media
              management.
            </p>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="py-16 sm:py-20 flex-grow">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-bold text-gray-800">
                From the Blog
              </h2>
              {/* Button to open the blog writer modal */}
              <button
                onClick={openModal}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                <PlusCircle className="w-5 h-5" /> {/* Lucide React icon */}
                Write a Blog
              </button>
            </div>
            {isLoading ? (
              <>
                <SkeletonList />
              </>
            ) : (
              <>
                {currentPosts.length > 0 ? (
                  <>
                    {" "}
                    {/* Grid for displaying blog posts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {currentPosts.map((post) => (
                        <div
                          key={post.id}
                          className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl"
                        >
                          <img
                            src={post.photo}
                            alt={post.title}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2 h-14 overflow-hidden">
                              {post.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-4 h-20 overflow-hidden">
                              {post.description}
                            </p>
                            <div className="flex justify-between items-center text-gray-500 text-xs mb-4">
                              <span>{post.username}</span>
                              <span>
                                {new Date(post.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <button
                              onClick={() => handleReadMoreClick(post)}
                              className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Pagination Controls */}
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
                  </>
                ) : (
                  <>
                    {" "}
                    <p className="text-gray-500 text-center py-8">
                      No blog found.
                    </p>
                  </>
                )}
              </>
            )}
          </div>
        </section>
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
    </>
  );
};

export default Blog;
