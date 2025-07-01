"use client";

import React, { useState } from "react";
import Navbar from "../LandingPage/Navbar";

const blogPosts = [
  {
    id: 1,
    title: "How AI is Transforming Your Facebook Page Management",
    excerpt:
      "Leverage the power of AI to save time and effort in managing your Facebook page. Learn about automated replies, negative comment detection, and more.",
    imageUrl: "https://placehold.co/600x400/AED6F1/000000?text=AI+Management",
    author: "Reply Master Team",
    date: "2025-06-15",
  },
  {
    id: 2,
    title: "Why Instant Customer Response Matters for Your Business",
    excerpt:
      "In today's fast-paced digital world, immediacy is key. Discover how quick responses improve customer satisfaction and retention.",
    imageUrl:
      "https://placehold.co/600x400/D4EFDF/000000?text=Customer+Response",
    author: "John Doe",
    date: "2025-06-10",
  },
  {
    id: 3,
    title: "Handling Negative Comments: How AI Can Help",
    excerpt:
      "Dealing with negative feedback can be challenging. Learn how our AI helps protect your brand and resolve issues quickly.",
    imageUrl:
      "https://placehold.co/600x400/FADBD8/000000?text=Negative+Comments",
    author: "Jane Smith",
    date: "2025-06-05",
  },
  {
    id: 4,
    title: "Boost Your Facebook Engagement: AI's Secret Tips",
    excerpt:
      "Looking for more engagement on your Facebook page? Utilize AI-powered strategies that can increase the reach and impact of your posts.",
    imageUrl: "https://placehold.co/600x400/D6DBDF/000000?text=Engagement+Tips",
    author: "Reply Master Team",
    date: "2025-05-30",
  },
  {
    id: 5,
    title: "Part 2: Optimizing Your Social Media Strategy with AI Tools",
    excerpt:
      "A deeper dive into using AI tools to enhance your social media presence. From analytics to content generation.",
    imageUrl: "https://placehold.co/600x400/C39BD3/000000?text=Social+Media+AI",
    author: "Ahmed Chowdhury",
    date: "2025-05-25",
  },
  {
    id: 6,
    title: "Future of Customer Service: Automated and Personalized",
    excerpt:
      "The future of customer service is closer than you think. Explore how AI enables personalized and efficient support.",
    imageUrl: "https://placehold.co/600x400/A2D9CE/000000?text=Future+CS",
    author: "Farzana Begum",
    date: "2025-05-20",
  },
];

const BlogPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 3;

  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}

      {/* Hero */}
      <section className="gradient-bg-hero text-white py-20 md:py-24 text-center rounded-b-3xl shadow-xl">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Blog</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Latest insights, tips, and trends in AI-powered social media
            management.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-gray-50 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:scale-105 transition duration-300"
              >
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                  <div className="flex justify-between text-gray-500 text-xs mb-4">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                  <a
                    href="#"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 space-x-2 flex-wrap">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-md border text-blue-600 ${
                currentPage === 1
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-blue-100 border-blue-400"
              }`}
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => goToPage(i + 1)}
                className={`px-4 py-2 rounded-md border ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white"
                    : "text-blue-600 hover:bg-blue-100 border-blue-400"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-md border text-blue-600 ${
                currentPage === totalPages
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-blue-100 border-blue-400"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
