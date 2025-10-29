"use client";
import { BrainIcon } from "lucide-react";
import React from "react";
import { FiCheck } from "react-icons/fi";
import FloatingChatbot from "./FloatingChatbot";
import Link from "next/link";
const PlatformWhatsAppPage = () => {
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
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20 mt-10">
        <div className="container mx-auto px-6 grid md:grid-cols-1 xl:grid-cols-2  gap-12 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              WhatsApp Automation by{" "}
              <span className="text-green-600">Reply Master AI</span>
            </h2>
            <p className="mt-4 text-lg text-gray-700 max-w-xl">
              Build smart, human-like conversations on WhatsApp. Provide instant
              support, send updates, and recover lost sales automatically.
            </p>
            <button
              onClick={handleChangeSignUp}
              className="mt-8 bg-green-600 text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-green-700 transition-colors duration-300 shadow-lg"
            >
              Automate WhatsApp Now
            </button>
          </div>
          <AnimatedWorkflow
            platformName="WhatsApp"
            platformIcon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.505 1.905 6.37l-.846 3.095 3.147-.817z" />
              </svg>
            }
            platformColor="bg-green-500"
            userAction="Message"
            aiReply="Smart Reply"
          />
        </div>
      </section>
      <section className="bg-white">
        {" "}
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-4"> Key Features</h3>
              <ul className="space-y-4 text-gray-700">
                <FeatureListItem>
                  <strong>AI-Driven Chat Automation:</strong> Instantly respond
                  to FAQs, orders, and product queries.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Message Templates:</strong> Use pre-built or custom
                  messages for order confirmation, delivery, or promotions.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Smart Recommendations:</strong> Suggest products or
                  services based on user messages.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Cart Recovery:</strong> Re-engage users who left
                  before completing checkout.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Broadcast & Bulk Messaging:</strong> Send campaign
                  messages to your saved customers.
                </FeatureListItem>
                <FeatureListItem>
                  <strong>Conversation Handoff:</strong> Automatically hand over
                  complex chats to a human agent when needed.
                </FeatureListItem>
              </ul>
            </div>
            <img
              src="/WhatsappKeyFeatures.svg"
              alt="Reply Master Icon"
              className="w-full h-full rounded-lg shadow-md "
            />
          </div>

          <div className="flex justify-center md:grid-cols-2 gap-12 items-center mb-16">
            {/* <PlaceholderImage
              alt="WhatsApp conversation example"
              className="md:order-2"
            /> */}
            <div className="md:order-1 bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Example in Action</h3>
              <p className="mb-4 text-gray-600">
                Customer: “Hi, is the premium plan still available?”
              </p>
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                <p className="font-semibold text-green-800">AI Reply:</p>
                <p className="italic text-green-700">
                  “Yes! Our Premium Plan is available with 10% off this week.
                  Would you like me to share the payment link?”
                </p>
              </div>
              <p className="mt-4 text-gray-600">
                Fast, helpful, and always on time — without human delay.
              </p>
            </div>
          </div>

          <div className="mt-16 bg-green-50 p-8 rounded-lg shadow-inner">
            <h3 className="text-2xl font-bold text-center mb-8">
              How to Add WhatsApp to Reply Master AI
            </h3>
            <ol className="space-y-6 max-w-2xl mx-auto">
              <HowToStep
                number="1"
                title="Go to Your Dashboard → Connect Platform"
              >
                Choose WhatsApp from the list.
              </HowToStep>
              <HowToStep number="2" title="Link Your WhatsApp Business Number">
                Use your verified WhatsApp Business API account.
              </HowToStep>
              <HowToStep number="3" title="Approve API Access">
                Grant permission for Reply Master AI to send and receive
                messages.
              </HowToStep>
              <HowToStep number="4" title="Set Templates & Keywords">
                Create automated response templates or allow AI to learn from
                your chat history.
              </HowToStep>
              <HowToStep number="5" title="Start Chat Automation">
                Your WhatsApp becomes an instant 24/7 customer support line.
              </HowToStep>
            </ol>
            <p className="text-center mt-8 text-xl font-semibold text-green-600">
              You’re ready! Every chat now gets a professional, AI-driven reply.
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
                src="/Whatsapp.svg"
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

export default PlatformWhatsAppPage;
