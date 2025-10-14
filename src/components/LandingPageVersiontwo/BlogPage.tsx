"use client";
import React, { useState, useEffect } from "react";
const BlogPage = () => (
  <main>
    <section className="pt-32 pb-20 hero-bg">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          The <span className="gradient-text">Reply Master AI</span> Blog
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Tips, tricks, and insights on AI-powered social media management.
        </p>
      </div>
    </section>
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Blog Post Card */}
          <div className="light-card rounded-xl overflow-hidden">
            <img
              src="https://placehold.co/600x400/E9D5FF/4C1D95?text=AI+Insights"
              alt="Blog post"
            />
            <div className="p-6">
              <p className="text-sm text-violet-500 font-semibold mb-2">
                Social Media Marketing
              </p>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                5 Ways AI Can Boost Your Instagram Engagement
              </h3>
              <p className="text-gray-600 mb-4">
                Discover how automation can save you time and grow your
                audience...
              </p>
              <a
                href="#"
                className="font-bold text-violet-600 hover:text-violet-800"
              >
                Read More &rarr;
              </a>
            </div>
          </div>
          {/* Blog Post Card */}
          <div className="light-card rounded-xl overflow-hidden">
            <img
              src="https://placehold.co/600x400/E9D5FF/4C1D95?text=Customer+Support"
              alt="Blog post"
            />
            <div className="p-6">
              <p className="text-sm text-violet-500 font-semibold mb-2">
                Customer Support
              </p>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                How to Provide 24/7 Support with a Chatbot
              </h3>
              <p className="text-gray-600 mb-4">
                Your AI assistant never sleeps. Learn how to set up an always-on
                support system...
              </p>
              <a
                href="#"
                className="font-bold text-violet-600 hover:text-violet-800"
              >
                Read More &rarr;
              </a>
            </div>
          </div>
          {/* Blog Post Card */}
          <div className="light-card rounded-xl overflow-hidden">
            <img
              src="https://placehold.co/600x400/E9D5FF/4C1D95?text=Product+Updates"
              alt="Blog post"
            />
            <div className="p-6">
              <p className="text-sm text-violet-500 font-semibold mb-2">
                Product Updates
              </p>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                New Feature: Advanced Analytics Dashboard
              </h3>
              <p className="text-gray-600 mb-4">
                We're excited to announce our new analytics suite to track your
                AI's performance...
              </p>
              <a
                href="#"
                className="font-bold text-violet-600 hover:text-violet-800"
              >
                Read More &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);
export default BlogPage;
