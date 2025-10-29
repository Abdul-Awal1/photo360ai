"use client";
import { BrainIcon, CheckIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { FiCheck } from "react-icons/fi";
import FloatingChatbot from "./FloatingChatbot";
import Link from "next/link";
const PlatformInstagramPage = () => {
  const AnimatedWorkflow = ({
    platformName,
    platformIcon,
    platformColor,
    userAction,
    aiReply,
  }) => (
    <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100 min-h-[250px] flex items-center justify-center">
      <div className="w-full flex flex-col md:flex-row justify-around items-center md:space-x-4 space-y-6 md:space-y-0">
        {/* Platform Section */}
        <div className="text-center flex flex-col items-center">
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mb-2 ${platformColor}`}
          >
            {platformIcon}
          </div>
          <p className="font-semibold text-base md:text-lg">{platformName}</p>
          <p className="text-sm text-gray-500 text-center">{userAction}</p>
        </div>

        {/* Arrow */}
        <svg
          className="w-10 h-10 text-gray-300 hidden md:block"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>

        {/* Mobile Arrow (Down) */}
        <svg
          className="w-8 h-8 text-gray-300 md:hidden rotate-90 my-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>

        {/* AI Section */}
        <div className="text-center flex flex-col items-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-2 bg-gradient-to-br from-blue-500 to-purple-600 animate-pulse-slow">
            <img
              src="/Icon_W.svg"
              alt="Reply Master Icon"
              className="w-14 h-auto"
            />
          </div>
          <p className="font-semibold text-base md:text-lg">Reply Master AI</p>
          <p className="text-sm text-gray-500">Processes & Replies</p>
        </div>

        {/* Arrow */}
        <svg
          className="w-10 h-10 text-gray-300 hidden md:block"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>

        {/* Mobile Arrow (Down) */}
        <svg
          className="w-8 h-8 text-gray-300 md:hidden rotate-90 my-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>

        {/* Reply Section */}
        <div className="text-center flex flex-col items-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-2 bg-gray-800 text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <p className="font-semibold text-base md:text-lg">Automated Reply</p>
          <p className="text-sm text-gray-500">{aiReply}</p>
        </div>
      </div>
    </div>
  );

  const FeatureListItem = ({ children }) => (
    <li className="flex items-start space-x-3">
      <FiCheck className="text-green-500 mt-1 flex-shrink-0" size={20} />
      <p className="text-gray-700">{children}</p>
    </li>
  );
  const PlaceholderImage = ({
    src,
    alt,
    className = "w-full h-64 object-cover rounded-lg shadow-md",
  }) => (
    <div
      className={`bg-gray-200 flex items-center justify-center text-gray-500 ${className}`}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span className="text-center p-4">{alt || "Image Placeholder"}</span>
      )}
    </div>
  );

  const HowToStep = ({ number, title, children }) => (
    <li className="flex items-start space-x-4">
      {/* Number Circle */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
        {number}
      </div>

      {/* Step Content */}
      <div>
        <p className="font-semibold text-gray-900 text-lg mb-1">{title}</p>
        <p className="text-gray-600">{children}</p>
      </div>
    </li>
  );
  const handleChangeSignUp = () => {
    window.open("/auth/signup", "_blank");
  };
  return (
    <div>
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
      <section className="bg-gradient-to-br from-pink-50 to-purple-100 py-20 mt-10">
        <div className="container mx-auto px-6 grid md:grid-cols-1 xl:grid-cols-2  gap-12 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Instagram Automation by{" "}
              <span className="text-pink-600">Reply Master AI</span>
            </h2>
            <p className="mt-4 text-lg text-gray-700 max-w-xl">
              Convert every DM, comment, and story mention into a lead. Engage
              followers in real-time and drive sales directly from Instagram.
            </p>
            <button
              onClick={handleChangeSignUp}
              className="mt-8 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg text-lg hover:opacity-90 transition-opacity duration-300 shadow-lg"
            >
              Automate Instagram Now
            </button>
          </div>
          <AnimatedWorkflow
            platformName="Instagram"
            platformIcon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z" />
              </svg>
            }
            platformColor="bg-gradient-to-br from-purple-500 to-pink-500"
            userAction="Story Mention"
            aiReply="Auto Thank You"
          />
        </div>
      </section>
      <section className="bg-white">
        {" "}
        <div className="container mx-auto px-6 py-16">
          <section className="bg-white"></section>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-4"> Key Features</h3>
              <ul className="space-y-4 text-gray-700">
                <FeatureListItem>
                  <strong>Auto-Replies to DMs:</strong> Reply instantly to
                  messages and inquiries.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Smart Comment Replies:</strong> Engage directly under
                  posts and ads with contextual AI responses.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Story Mention Replies:</strong> Respond to story tags
                  and mentions automatically.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Lead Collection via DM:</strong> Capture customer info
                  and sync with CRM or email tools.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Sentiment Awareness:</strong> Detects excitement,
                  confusion, or concern — adjusts reply tone accordingly.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Multi-Brand Management:</strong> Manage multiple
                  Instagram accounts under one dashboard.
                </FeatureListItem>
              </ul>
            </div>
            <img
              src="/InstagramKeyFeatures.svg"
              alt="Reply Master Icon"
              className="w-full h-full rounded-lg shadow-md "
            />
          </div>

          <div className="flex justify-center md:grid-cols-2 gap-12 items-center mb-16">
            {/* <PlaceholderImage
              alt="Instagram conversation example"
              className="md:order-2"
            /> */}
            <div className="md:order-1 bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Example in Action</h3>
              <p className="mb-4 text-gray-600">
                Follower: “Do you ship outside Dhaka?”
              </p>
              <div className="bg-pink-50 border-l-4 border-pink-500 p-4 rounded-r-lg">
                <p className="font-semibold text-pink-800">AI Reply:</p>
                <p className="italic text-pink-700">
                  “Yes! We deliver across Bangladesh. Orders placed today arrive
                  within 2-3 days.”
                </p>
              </div>
              <p className="mt-4 text-gray-600">
                Quick, polite, and personalized — your followers feel cared for,
                instantly.
              </p>
            </div>
          </div>

          <div className="mt-16 bg-pink-50 p-8 rounded-lg shadow-inner">
            <h3 className="text-2xl font-bold text-center mb-8">
              How to Add Instagram to Reply Master AI
            </h3>
            <ol className="space-y-6 max-w-2xl mx-auto">
              <HowToStep number="1" title="Open Dashboard → Connect Platform">
                Select Instagram from the integration list.
              </HowToStep>
              <HowToStep
                number="2"
                title="Login to Your Instagram Business Account"
              >
                (Make sure it’s linked to your Facebook Page in Meta Business
                Suite.)
              </HowToStep>
              <HowToStep number="3" title="Authorize Access Permissions">
                Grant permission to manage your messages, comments, and
                mentions.
              </HowToStep>
              <HowToStep number="4" title="Choose Your Auto-Reply Settings">
                Define your preferred tone, custom responses, and trigger
                conditions.
              </HowToStep>
              <HowToStep number="5" title="Save & Sync">
                Once synced, your AI starts replying instantly.
              </HowToStep>
            </ol>
            <p className="text-center mt-8 text-xl font-semibold text-green-600">
              You’re now fully automated on Instagram — engage like never
              before.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Manage Everything from One Dashboard
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            No need to switch tabs between platforms. Reply Master AI brings
            Facebook, Instagram, and WhatsApp into a single, intuitive
            dashboard.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 max-w-5xl mx-auto">
            <div className="bg-gray-100 p-6 rounded-lg shadow-sm flex items-center justify-center">
              Track engagement analytics in real time
            </div>
            <div className="bg-gray-100 p-6 rounded-lg shadow-sm flex items-center justify-center">
              Customize AI tone per platform
            </div>
            <div className="bg-gray-100 p-6 rounded-lg shadow-sm flex items-center justify-center">
              Manage multiple brand pages
            </div>
            <div className="bg-gray-100 p-6 rounded-lg shadow-sm flex items-center justify-center">
              Control all customer communication effortlessly
            </div>
          </div>
          <div className="mt-12">
            <div className="flex justify-center">
              <img
                src="/Instagram.svg"
                alt="Reply Master Icon"
                className="rounded-lg shadow-md w-[1020px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Why Users Love Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Users Love Reply Master AI
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <p className="text-lg bg-white p-4 rounded-lg shadow-sm">
              Respond to every comment & message instantly
            </p>
            <p className="text-lg bg-white p-4 rounded-lg shadow-sm">
              Reduce manual workload by up to 80%
            </p>
            <p className="text-lg bg-white p-4 rounded-lg shadow-sm">
              Increase customer satisfaction & page rating
            </p>
            <p className="text-lg bg-white p-4 rounded-lg shadow-sm">
              Handle negative comments proactively
            </p>
            <p className="text-lg bg-white p-4 rounded-lg shadow-sm">
              Build consistent brand voice across platforms
            </p>
          </div>
        </div>
      </section>
      {/* Final CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container mx-auto px-6 py-20 text-center text-white">
          <h2 className="text-4xl font-extrabold mb-4">
            Ready to Automate Your Social Media Presence?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Stop juggling platforms and replying manually. Let Reply Master AI
            handle your Facebook, Instagram, and WhatsApp conversations —
            smartly and instantly.
          </p>
          <button
            onClick={handleChangeSignUp}
            className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
          >
            Start today at replymaster.ai
          </button>
          <p className="mt-6 text-blue-200 text-xl font-medium">
            One dashboard. One AI. Complete engagement.
          </p>
        </div>
      </section>
      <FloatingChatbot />
    </div>
  );
};
export default PlatformInstagramPage;
