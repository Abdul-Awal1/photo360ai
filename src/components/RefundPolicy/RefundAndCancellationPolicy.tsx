"use client";
import React from "react";
import {
  ChevronRightIcon,
  FileTextIcon,
  ShieldCheckIcon,
  ExternalLinkIcon,
  MenuIcon, // Added for mobile menu
  XIcon, // Added for closing mobile menu
} from "lucide-react"; // Using lucide-react for icons
import { useEffect, useState } from "react"; // For handling scroll and active nav item

// Helper component for each section to maintain consistent styling
const Section = ({ title, children, id }) => (
  <section
    id={id}
    className="mb-12 p-6 sm:p-8 bg-white dark:bg-gray-800/90 rounded-xl shadow-xl transition-all duration-300 ease-in-out hover:shadow-2xl transform hover:-translate-y-1.5 border-l-4 border-transparent hover:border-sky-500 dark:hover:border-sky-400 group"
  >
    <h2 className="flex items-center text-2xl sm:text-3xl font-bold text-sky-700 dark:text-sky-300 mb-6 pb-4 border-b-2 border-sky-200 dark:border-gray-700">
      <FileTextIcon className="w-8 h-8 mr-4 text-sky-500 dark:text-sky-400 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
      {title}
    </h2>
    <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed prose prose-sky dark:prose-invert max-w-none prose-a:text-sky-600 prose-a:hover:text-sky-700 dark:prose-a:text-sky-400 dark:prose-a:hover:text-sky-300 prose-strong:text-gray-800 dark:prose-strong:text-gray-200">
      {children}
    </div>
  </section>
);

// Helper component for list items with a chevron icon
const ListItem = ({ children }) => (
  <li className="flex items-start py-1">
    <ChevronRightIcon className="w-6 h-6 text-sky-600 dark:text-sky-400 mr-2.5 mt-1 flex-shrink-0 transform transition-transform duration-200 group-hover:translate-x-1" />
    <span className="flex-1">{children}</span>
  </li>
);

export default function RefundAndCancellationPolicyPage() {
  const companyName = "ReplyMaster.ai";
  const effectiveDate = "October 1, 2025";

  const navItems = [
    { id: "introduction", title: "1. Introduction" },
    { id: "refund-eligibility", title: "2. Refund Eligibility" },
    { id: "refund-process", title: "3. Refund Window & Process" },
    { id: "cancellation-policy", title: "4. Cancellation Policy" },
    { id: "how-to-request", title: "5. How to Request a Refund" },
  ];

  const [activeSection, setActiveSection] = useState("introduction");
  const [isNavVisible, setIsNavVisible] = useState(false); // For nav animation
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    // For nav animation
    const timer = setTimeout(() => setIsNavVisible(true), 300);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "0px 0px -80% 0px", threshold: 0.01 }
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      clearTimeout(timer);
      navItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [navItems]);

  return (
    <>
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0 ">
        <div className="container mx-auto flex justify-between items-center px-4">
          <a
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-[150px] sm:w-[232px] h-8"
            />
          </a>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm  text-white hover:underline">
              Back to Home
            </a>
            <button
              onClick={() => setIsMobileNavOpen(true)}
              className="lg:hidden text-white p-2 rounded-md hover:bg-white/20 transition-colors "
              aria-label="Open navigation menu"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-sky-900 dark:to-indigo-950 text-gray-800 dark:text-gray-200 font-inter p-4 sm:p-6 md:p-8 selection:bg-sky-300 selection:text-sky-900 dark:selection:bg-sky-700 dark:selection:text-white">
        {isMobileNavOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={() => setIsMobileNavOpen(false)}
            aria-hidden="true"
          ></div>
        )}

        <nav
          className={`
            fixed top-0 left-0 h-full w-80 p-6 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-2xl z-[60] border-r border-gray-200 dark:border-gray-700/50
            transition-transform duration-300 ease-in-out
            ${isMobileNavOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0 lg:block lg:fixed lg:top-[11%] lg:left-8 md:h-[70vh] lg:h-auto lg:w-auto lg:max-w-[300px] lg:rounded-2xl
            lg:transition-all lg:duration-500 lg:ease-out
            ${
              isNavVisible
                ? "lg:opacity-100 lg:translate-x-0 "
                : "lg:opacity-0 lg:-translate-x-10"
            }
          `}
        >
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-sky-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-sky-700 dark:text-sky-300">
              Table of Contents
            </h3>
            <button
              onClick={() => setIsMobileNavOpen(false)}
              className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-white dark:hover:text-sky-300 p-2 rounded-md hover:bg-gradient-to-r hover:from-sky-600 hover:to-indigo-700
              transition-colors"
            >
              <XIcon className="w-7 h-7" />
            </button>
          </div>

          <ul className="space-y-2.5 overflow-y-auto max-h-[calc(100vh-120px)] lg:max-h-[70vh] overflow-x-hidden">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setIsMobileNavOpen(false)}
                  className={`group flex items-center px-4 py-2.5 rounded-lg transition-all duration-200 ease-in-out text-sm font-medium
                  ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-sky-500 to-indigo-600 dark:from-sky-600 dark:to-indigo-700 text-white shadow-lg scale-105 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-800 ring-sky-400 dark:ring-sky-500"
                      : "text-gray-600 dark:text-gray-400 hover:bg-sky-100 dark:hover:bg-gray-700/80 hover:text-sky-700 dark:hover:text-sky-200 hover:pl-5"
                  }`}
                >
                  <ChevronRightIcon
                    className={`w-5 h-5 mr-2.5 transition-transform duration-200 ease-in-out
                    ${
                      activeSection === item.id
                        ? "rotate-90 text-white"
                        : "text-sky-400 dark:text-sky-500 group-hover:text-sky-600 dark:group-hover:text-sky-300"
                    }`}
                  />
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container mx-auto max-w-8xl lg:pl-80">
          <header className="mb-16 text-center py-12 bg-gradient-to-tr gradient-bg-hero dark:from-sky-700 dark:via-indigo-800 dark:to-purple-900 rounded-2xl shadow-2xl text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/25 backdrop-blur-sm opacity-80"></div>
            <div
              className="absolute inset-0 pattern-dots opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(currentColor 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            ></div>
            <div className="relative z-10 p-6">
              <ShieldCheckIcon className="w-20 h-20 mx-auto mb-6 text-white/90 animate-pulse" />
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-md">
                Refund & Cancellation Policy
              </h1>
              <p className="text-white/90 text-lg sm:text-xl">
                Last Updated: {effectiveDate}
              </p>
              <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
                Our policy for refunds and cancellations is designed to be clear
                and fair. Please review the terms below.
              </p>
            </div>
          </header>

          <main className="space-y-16">
            <Section title="1. Introduction" id="introduction">
              <p>
                At {companyName}, we aim to provide you high-quality AI-powered
                services. This Refund & Cancellation Policy describes how
                refunds are handled for payments made through SSLCommerz (for
                Bangladeshi customers) and Stripe (for global customers).
              </p>
            </Section>

            <Section title="2. Refund Eligibility" id="refund-eligibility">
              <p>
                Refund eligibility depends on the type of product or service,
                time elapsed since purchase, and usage. For digital services and
                subscriptions, we offer refunds only in certain cases.
              </p>
            </Section>

            <Section title="3. Refund Window & Process" id="refund-process">
              <p>
                For both SSLCommerz and Stripe payments, the refund request must
                be made within <strong>7 days</strong> from the date of service
                activation or delivery. Refunds will be issued to the same
                payment method used for the original transaction.
              </p>
            </Section>

            <Section title="4. Cancellation Policy" id="cancellation-policy">
              <p>
                You can cancel your subscription at any time via your account
                settings. The cancellation becomes effective at the end of the
                current billing period. We do not offer prorated refunds for
                unused days left in the period.
              </p>
            </Section>

            <Section title="5. How to Request a Refund" id="how-to-request">
              <p>
                To request a refund, please contact our support team via email
                at{" "}
                <a
                  href="mailto:support@replymaster.ai"
                  className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline"
                >
                  support@replymaster.ai
                </a>{" "}
                with the following information:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>Your Order ID</ListItem>
                <ListItem>The Transaction ID</ListItem>
                <ListItem>The email address used for the purchase</ListItem>
                <ListItem>A clear reason for the refund request</ListItem>
              </ul>
            </Section>
          </main>

          <footer className="mt-20 py-12 text-center text-gray-600 dark:text-gray-400 border-t-2 border-sky-200/70 dark:border-sky-700/30">
            <p className="text-base mb-2">
              &copy; {new Date().getFullYear()} {companyName}. All Rights
              Reserved.
            </p>
            <p className="text-sm">
              <a
                href="/gdpr-policy"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                GDPR Policy
              </a>
              <span className="mx-1.5 text-gray-400 dark:text-gray-600">|</span>
              <a
                href="/terms"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                Terms of Service
              </a>
              <span className="mx-1.5 text-gray-400 dark:text-gray-600">|</span>
              <a
                href="/privacy"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                Privacy Policy
              </a>
              <span className="mx-1.5 text-gray-400 dark:text-gray-600">|</span>
              <a
                href="#introduction"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                Back to Top
              </a>
            </p>
            <p className="text-xs mt-6 text-gray-500 dark:text-gray-500">
              This document was last updated on {effectiveDate}.
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}
