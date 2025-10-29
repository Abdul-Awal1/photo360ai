"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import FloatingChatbot from "../LandingPageVersiontwo/FloatingChatbot";
const FeaturesPage = () => (
  <main>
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
        <Link href="/" className="text-sm text-white hover:underline">
          Back to Home
        </Link>
      </div>
    </nav>
    <section className="pt-32 pb-20 text-center hero-bg">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          Reply Master AI –{" "}
          <span className="gradient-text">Feature Deep Dive</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Discover the powerful features that make Reply Master AI the ultimate
          tool for social media management.
        </p>
      </div>
    </section>
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 space-y-24">
        {/* Feature 1 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-violet-100 text-violet-600 text-sm font-bold px-3 py-1 rounded-full mb-4">
              Instant Auto-Reply
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Never Miss an Interaction
            </h2>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>24/7 Response Time:</strong> Replies are generated the
                  moment a customer interacts, no matter the hour.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Personalized Replies:</strong> Adjust tone and style
                  to fit your brand voice while keeping automation natural.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Crisis Control:</strong> Immediate responses prevent
                  negative sentiment from building up.
                </span>
              </li>
            </ul>
          </div>
          <div>
            <img
              src="/InstantAuto-Reply.svg"
              alt="Instant Auto-Reply"
              className="rounded-3xl shadow-2xl  border border-gray-200 w-[550px] h-auto"
            />
          </div>
        </div>
        {/* Feature 2 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src="/Cross-PlatformSupport.svg"
              alt="Cross-Platform Support"
              className="rounded-3xl shadow-2xl  border border-gray-200 w-[550px] h-auto"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="inline-block bg-violet-100 text-violet-600 text-sm font-bold px-3 py-1 rounded-full mb-4">
              Cross-Platform Support
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              One Dashboard for All Channels
            </h2>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Seamless Switching:</strong> Respond to messages
                  without juggling between multiple apps.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Unified Notifications:</strong> Get real-time alerts
                  from all platforms for zero-delay communication.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Scalable Setup:</strong> Easily add new accounts or
                  pages as your brand grows.
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* Feature 3 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-violet-100 text-violet-600 text-sm font-bold px-3 py-1 rounded-full mb-4">
              AI-Powered Conversations
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Smart Replies That Feel Natural
            </h2>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Contextual Understanding:</strong> Goes beyond
                  keywords—our AI understands full sentences and customer
                  intent.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Sentiment Detection:</strong> Recognizes emotions and
                  adjusts replies accordingly.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Human-Like Flow:</strong> Replies are natural,
                  engaging, and tailored, not robotic.
                </span>
              </li>
            </ul>
          </div>
          <div>
            <img
              src="/AI-PoweredConversations.svg"
              alt="AI-Powered Conversations"
              className="rounded-3xl shadow-2xl border border-gray-200 w-[550px] h-auto"
            />
          </div>
        </div>
        {/* Feature 4 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src="/InboxManagement.svg"
              alt="Inbox Management"
              className="rounded-3xl shadow-2xl border border-gray-200 w-[550px] h-auto"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="inline-block bg-violet-100 text-violet-600 text-sm font-bold px-3 py-1 rounded-full mb-4">
              Inbox Management
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Organize, Tag & Prioritize
            </h2>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Unified Inbox:</strong> All comments, messages, and
                  DMs land in one organized space.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Tagging & Categorization:</strong> Mark conversations
                  for faster handling (e.g., “VIP,” “Support,” “Lead”).
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Team Collaboration:</strong> Assign conversations to
                  teammates and track progress seamlessly.
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* Feature 5 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-violet-100 text-violet-600 text-sm font-bold px-3 py-1 rounded-full mb-4">
              Engagement Boost
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Turn Comments into Conversions
            </h2>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Algorithm Advantage:</strong> Active responses
                  increase visibility in social media algorithms.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Higher Conversion Rates:</strong> Quick replies
                  encourage users to take the next step.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Turn Followers Into Fans:</strong> Build trust and
                  transform passive scrollers into a loyal community.
                </span>
              </li>
            </ul>
          </div>
          <div>
            <img
              src="/EngagementBoost.svg"
              alt="Engagement Boost"
              className="rounded-3xl shadow-2xl border border-gray-200 w-[550px] h-auto"
            />
          </div>
        </div>
        {/* Feature 6 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src="/24-7Availability.svg"
              alt="24/7 Availability"
              className="rounded-3xl shadow-2xl border border-gray-200 w-[550px] h-auto"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="inline-block bg-violet-100 text-violet-600 text-sm font-bold px-3 py-1 rounded-full mb-4">
              24/7 Availability
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your AI Works, Even When You Don't
            </h2>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Always-On Support:</strong> Your AI assistant doesn’t
                  sleep, take breaks, or miss holidays.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Global Time Zone Coverage:</strong> Perfect for
                  businesses with international audiences.
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-violet-500 mr-3 mt-1"></i>
                <span>
                  <strong>Scalable Engagement:</strong> Handle 10 or 10,000
                  interactions daily without missing a beat.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <FloatingChatbot />
  </main>
);
export default FeaturesPage;
