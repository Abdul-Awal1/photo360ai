"use client";
import { BrainIcon } from "lucide-react";
import React from "react";
import { FiCheck } from "react-icons/fi";
import FloatingChatbot from "./FloatingChatbot";
import Link from "next/link";
const PlatformFacebookPage = () => {
  // Supporting subcomponents inside the same file
  const FeatureListItem = ({ children }) => (
    <li className="flex items-start space-x-3">
      <FiCheck className="text-green-500 mt-1 flex-shrink-0" size={20} />
      <p className="text-gray-700">{children}</p>
    </li>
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
  const handleChangeSignUp = () => {
    window.open("/auth/signup", "_blank");
  };
  return (
    <main>
      {/* Hero Section */}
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
      {/* Workflow Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 mt-10">
        <div className="container mx-auto px-6 grid md:grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Facebook Automation by{" "}
              <span className="text-blue-600">Reply Master AI</span>
            </h2>
            <p className="mt-4 text-lg text-gray-700 max-w-xl">
              Turn your Facebook Page into a Smart Assistant. Instantly reply to
              comments and DMs, manage conversations, and never miss a lead
              again.
            </p>
            <button
              onClick={handleChangeSignUp}
              className="mt-8 bg-blue-600 text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-blue-700 transition-colors duration-300 shadow-lg"
            >
              Automate Facebook Now
            </button>
          </div>
          <AnimatedWorkflow
            platformName="Facebook"
            platformIcon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z" />
              </svg>
            }
            platformColor="bg-blue-600"
            userAction="New Comment + Inbox Message"
            aiReply="Instant Reply"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-4">Key Features</h3>
              <ul className="space-y-4 text-gray-700">
                <FeatureListItem>
                  <strong>Auto-Replies to Comments:</strong> Respond instantly
                  to FAQs like “price?”, “is this available?”, or “how to
                  order?”
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Messenger Automation:</strong> Reply to DMs and follow
                  up with personalized AI-powered messages.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Sentiment Detection:</strong> Identify and privately
                  alert you about negative or spam comments.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>AI Tone Customization:</strong> Choose between
                  professional, friendly, or fun responses.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Multi-Page Management:</strong> Manage multiple
                  Facebook Pages in one dashboard.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Analytics Dashboard:</strong> Monitor engagement rates
                  and reply performance in real time.
                </FeatureListItem>
              </ul>
            </div>
            <img
              src="/FacebookKeyFeatures.svg"
              alt="Reply Master Icon"
              className="w-full h-full rounded-lg shadow-md "
            />
          </div>

          {/* Example Section */}
          <div className="flex justify-center md:grid-cols-2 gap-12 items-center mb-16">
            {/* <PlaceholderImage
              alt="Facebook conversation example"
              className="md:order-2"
            /> */}
            <div className="md:order-1 bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Example in Action</h3>
              <p className="mb-4 text-gray-600">
                Suppose you post a product photo. Someone comments: “Is this
                available in red?”
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="font-semibold text-blue-800">
                  Within seconds, Reply Master AI replies:
                </p>
                <p className="italic text-blue-700">
                  “Yes! Our red variant is available. Would you like the link to
                  order?”
                </p>
              </div>
              <p className="mt-4 text-gray-600">
                Your customer feels attended to — instantly. You didn’t even
                open Facebook.
              </p>
            </div>
          </div>

          {/* How To Section */}
          <div className="mt-16 bg-blue-50 p-8 rounded-lg shadow-inner">
            <h3 className="text-2xl font-bold text-center mb-8">
              How to Add Facebook to Reply Master AI
            </h3>
            <ol className="space-y-6 max-w-2xl mx-auto">
              <HowToStep number="1" title="Login to Your Dashboard">
                Go to replymaster.ai and sign in using your account credentials.
              </HowToStep>
              <HowToStep
                number="2"
                title="Navigate to “Connect Platform” Section"
              >
                In the sidebar, click Facebook → Connect Page.
              </HowToStep>
              <HowToStep number="3" title="Grant Facebook Permissions">
                Log into your Facebook account and approve the permissions for
                Reply Master AI.
              </HowToStep>
              <HowToStep number="4" title="Select Your Page(s)">
                Choose one or multiple Pages you want to automate.
              </HowToStep>
              <HowToStep number="5" title="Customize Settings">
                Set your preferred tone, keywords, and auto-reply style.
              </HowToStep>
            </ol>
            <p className="text-center mt-8 text-xl font-semibold text-green-600">
              That’s it! Your Facebook Page is now AI-powered — ready to
              auto-reply 24/7.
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
                src="/Facebook.svg"
                alt="Reply Master Icon"
                className="rounded-lg shadow-md w-[1020px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Why Users Love Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-5xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Why Users Love Reply Master AI
          </h2>

          <div className="mt-10 bg-[#f0f4ff] py-10 sm:py-12 px-4 sm:px-6 rounded-2xl">
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#1877F2] mb-10">
              Key Facebook Auto-Reply Features
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 place-items-center">
              {/* Top 3 boxes */}
              <p className="text-base sm:text-lg bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:bg-[#1877F2] hover:text-white transition-all duration-300 w-full max-w-sm">
                Respond to every comment & message instantly
              </p>
              <p className="text-base sm:text-lg bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:bg-[#1877F2] hover:text-white transition-all duration-300 w-full max-w-sm">
                Reduce manual workload by up to 80%
              </p>
              <p className="text-base sm:text-lg bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:bg-[#1877F2] hover:text-white transition-all duration-300 w-full max-w-sm">
                Increase customer satisfaction & page rating
              </p>

              {/* Bottom 2 boxes — now responsive and aligned */}
              <p className="text-base sm:text-lg bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:bg-[#1877F2] hover:text-white transition-all duration-300 w-full max-w-sm">
                Handle negative comments proactively
              </p>
              <p className="text-base sm:text-lg bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:bg-[#1877F2] hover:text-white transition-all duration-300 w-full max-w-sm">
                Build consistent brand voice across platforms
              </p>
            </div>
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
    </main>
  );
};

export default PlatformFacebookPage;
