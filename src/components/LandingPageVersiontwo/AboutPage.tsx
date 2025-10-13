"use client";
import React, { useState, useEffect } from "react";
const AboutPage = () => (
  <main>
    <section className="pt-32 pb-20 hero-bg">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Our Mission:{" "}
          <span className="gradient-text">
            Humanizing Digital Conversations
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          We believe that technology should empower businesses to connect with
          their customers on a deeper, more personal level.
        </p>
      </div>
    </section>
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="prose lg:prose-xl mx-auto text-gray-700 space-y-6">
          <h2>The Story Behind Reply Master AI</h2>
          <p>
            In today's fast-paced digital world, staying connected with your
            audience across multiple platforms is more than a full-time job—it's
            a 24/7 commitment. We saw countless businesses, from passionate
            solopreneurs to growing enterprises, struggling to keep up with the
            constant stream of comments, messages, and reviews. Opportunities
            were missed, customers felt ignored, and brand reputations were at
            risk.
          </p>
          <p>
            We knew there had to be a better way. That’s why we created Reply
            Master AI: a smart, intuitive, and powerful platform designed to
            automate your social media engagement without sacrificing the
            personal touch. Our goal isn't to replace human interaction but to
            enhance it. By handling the repetitive, time-consuming queries, we
            free you and your team to focus on what truly matters: building
            relationships and growing your business.
          </p>
          <h3>Our Vision</h3>
          <p>
            Our vision is to be the leading force in AI-driven customer
            communication, creating a world where every business, regardless of
            size, can offer immediate, intelligent, and meaningful support to
            its audience. We're committed to continuous innovation, ensuring our
            technology not only keeps pace with the ever-evolving social media
            landscape but stays one step ahead.
          </p>
          <h3>Our Values</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Customer-Centricity:</strong> Our users are at the heart
              of everything we build. We listen, adapt, and strive to solve
              their biggest challenges.
            </li>
            <li>
              <strong>Innovation:</strong> We are constantly pushing the
              boundaries of what AI can do to make communication more efficient
              and effective.
            </li>
            <li>
              <strong>Integrity:</strong> We believe in transparency, security,
              and ethical practices. Your trust is our most valuable asset.
            </li>
          </ul>
        </div>
      </div>
    </section>
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Meet the Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
          <div className="text-center">
            <img
              src="https://i.pravatar.cc/150?img=11"
              alt="Team Member 1"
              className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg"
            />
            <h4 className="text-xl font-bold">Alex Johnson</h4>
            <p className="text-gray-500">Founder & CEO</p>
          </div>
          <div className="text-center">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Team Member 2"
              className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg"
            />
            <h4 className="text-xl font-bold">Maria Garcia</h4>
            <p className="text-gray-500">Head of Product</p>
          </div>
          <div className="text-center">
            <img
              src="https://i.pravatar.cc/150?img=13"
              alt="Team Member 3"
              className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg"
            />
            <h4 className="text-xl font-bold">David Chen</h4>
            <p className="text-gray-500">Lead AI Engineer</p>
          </div>
        </div>
      </div>
    </section>
  </main>
);
export default AboutPage;
