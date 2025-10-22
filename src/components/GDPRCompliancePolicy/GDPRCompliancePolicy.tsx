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
const GdprCompliancePolicy: React.FC = () => {
  const companyName = "Reply Master AI";
  const effectiveDate = "October 22, 2025";

  const navItems = [
    { id: "introduction", title: "1. Introduction and Scope" },
    { id: "roles", title: "2. Our Roles" },
    { id: "legal-basis", title: "3. Legal Basis for Processing" },
    { id: "data-subject-rights", title: "4. Data Subject Rights" },
    { id: "data-transfers", title: "5. International Data Transfers" },
    { id: "dpa", title: "6. Data Processing Agreement" },
    { id: "security", title: "7. Data Security" },
    { id: "contact", title: "8. Contact Us" },
  ];

  const [activeSection, setActiveSection] = useState("introduction");
  const [isNavVisible, setIsNavVisible] = useState(false); // For nav animation
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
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
      if (element) observer.observe(element);
    });

    return () => {
      clearTimeout(timer);
      navItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer.unobserve(element);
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
            <a href="/" className="text-sm text-white hover:underline">
              Back to Home
            </a>
            <button
              onClick={() => setIsMobileNavOpen(true)}
              className="lg:hidden text-white p-2 rounded-md hover:bg-white/20 transition-colors"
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
              className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-white dark:hover:text-sky-300 p-2 rounded-md hover:bg-gradient-to-r hover:from-sky-600 hover:to-indigo-700 transition-colors"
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
                GDPR Compliance Statement
              </h1>
              <p className="text-white/90 text-lg sm:text-xl">
                Last Updated: {effectiveDate}
              </p>
              <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
                Our commitment to your privacy and data protection under GDPR.
              </p>
            </div>
          </header>

          <main className="space-y-16">
            <Section title="1. Introduction and Scope" id="introduction">
              <p>
                {companyName} ("we," "us," or "our") is fully committed to
                compliance with the General Data Protection Regulation (GDPR),
                which applies to individuals ("Data Subjects") within the
                European Economic Area (EEA) and the United Kingdom (UK).
              </p>
              <p>
                This GDPR Compliance Statement explains our role as both a Data
                Controller and a Data Processor, outlines the legal bases for
                our processing activities, and details the specific rights
                afforded to Data Subjects under the GDPR. This document
                supplements our main Privacy Policy.
              </p>
            </Section>

            <Section
              title="2. Our Roles as Data Controller and Data Processor"
              id="roles"
            >
              <p>
                The GDPR distinguishes between "Data Controllers" (who determine
                the purposes and means of processing) and "Data Processors" (who
                process data on behalf of a controller). {companyName} acts in
                both capacities:
              </p>
              <p>
                <strong>{companyName} as Data Controller:</strong> We act as a
                Data Controller for the personal data of our direct customers
                (the individuals or businesses who subscribe to our Service).
                This includes:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Account Information:</strong> Name, email address, and
                  billing details provided at sign-up.
                </ListItem>
                <ListItem>
                  <strong>Communication Data:</strong> Information you provide
                  when contacting our support team.
                </ListItem>
                <ListItem>
                  <strong>Usage Data:</strong> Automatically collected technical
                  and interaction data about how you use the {companyName}{" "}
                  dashboard and platform.
                </ListItem>
              </ul>
              <p>
                <strong>{companyName} as Data Processor:</strong> We act as a
                Data Processor for the personal data that our customers (the
                Controllers) manage through our Service. Our customers are the
                Data Controllers for this data. This includes:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>End-User Content:</strong> Comments from Facebook
                  Pages, comments and Direct Messages from Instagram accounts,
                  and messages from WhatsApp Business accounts.
                </ListItem>
                <ListItem>
                  <strong>End-User Metadata:</strong> The associated names, user
                  IDs (e.g., PSID), phone numbers, and timestamps connected to
                  that content.
                </ListItem>
              </ul>
              <p>
                As the Data Controller, our Customer (the Facebook Page,
                Instagram account, or WhatsApp Business account owner) is solely
                responsible for ensuring they have a valid legal basis (e.g.,
                consent, legitimate interest) to collect and process their
                end-users' personal data using our Service.
              </p>
            </Section>

            <Section
              title="3. Legal Basis for Processing (As Data Controller)"
              id="legal-basis"
            >
              <p>
                We process our direct customers' personal data based on the
                following legal bases under GDPR Article 6:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Contractual Necessity (Art. 6(1)(b)):</strong> We
                  process your Account Information and associated data to
                  fulfill our contract with you—that is, to provide, maintain,
                  and secure the {companyName} Service you subscribed to.
                </ListItem>
                <ListItem>
                  <strong>Legitimate Interests (Art. 6(1)(f)):</strong> We
                  process Usage Data and Communication Data to operate and
                  improve our Service, such as for security monitoring,
                  analytics, bug fixing, and service enhancement. We also rely
                  on legitimate interest for certain marketing communications,
                  from which you can opt out.
                </ListItem>
                <ListItem>
                  <strong>Legal Obligation (Art. 6(1)(c)):</strong> We may be
                  required to process certain data (e.g., billing records) to
                  comply with our legal and financial obligations.
                </ListItem>
                <ListItem>
                  <strong>Consent (Art. 6(1)(a)):</strong> Where required, we
                  will ask for your explicit consent to process your data, such
                  as for sending non-essential marketing communications.
                </ListItem>
              </ul>
            </Section>

            <Section title="4. Data Subject Rights" id="data-subject-rights">
              <p>
                If you are a Data Subject in the EEA or UK, you have the
                following rights regarding your personal data:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Right of Access (Art. 15):</strong> The right to
                  request copies of your personal data.
                </ListItem>
                <ListItem>
                  <strong>Right to Rectification (Art. 16):</strong> The right
                  to request that we correct any inaccurate or incomplete data.
                </ListItem>
                <ListItem>
                  <strong>Right to Erasure (Art. 17):</strong> The right to
                  request that we erase your personal data ("right to be
                  forgotten"), under certain conditions.
                </ListItem>
                <ListItem>
                  <strong>Right to Restrict Processing (Art. 18):</strong> The
                  right to request that we restrict the processing of your data,
                  under certain conditions.
                </ListItem>
                <ListItem>
                  <strong>Right to Object (Art. 21):</strong> The right to
                  object to our processing of your data when it is based on
                  legitimate interests.
                </ListItem>
                <ListItem>
                  <strong>Right to Data Portability (Art. 20):</strong> The
                  right to request that we transfer the data we have collected
                  to another organization, or directly to you, in a structured,
                  machine-readable format.
                </ListItem>
                <ListItem>
                  <strong>Right to Withdraw Consent (Art. 7):</strong> If
                  processing is based on your consent, you have the right to
                  withdraw it at any time.
                </ListItem>
                <ListItem>
                  <strong>Right to Lodge a Complaint (Art. 77):</strong> You
                  have the right to lodge a complaint with your local Data
                  Protection Authority (DPA).
                </ListItem>
              </ul>
              <p>
                <strong>How to Exercise Your Rights:</strong>
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>If you are a {companyName} Customer:</strong> You may
                  exercise these rights by contacting us directly at{" "}
                  <a
                    href="mailto:support@replymaster.ai"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    support@replymaster.ai
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                  .
                </ListItem>
                <ListItem>
                  <strong>
                    If your data is processed by our Service (e.g., you
                    commented on a Facebook Page that uses our Service):
                  </strong>{" "}
                  You must contact the Data Controller (the owner of the
                  Facebook Page, Instagram account, or WhatsApp Business
                  account) to exercise your rights. {companyName}, as a Data
                  Processor, is obligated to act upon the documented
                  instructions of our customer (the Controller).
                </ListItem>
              </ul>
            </Section>

            <Section
              title="5. International Data Transfers"
              id="data-transfers"
            >
              <p>
                To provide the Service, we utilize third-party providers (such
                as Google Cloud for hosting and OpenAI for AI processing) that
                may be located outside the EEA. This means your data, and the
                data you process, may be transferred to and stored in countries
                like the United States.
              </p>
              <p>
                We ensure such transfers are lawful under GDPR by relying on
                established legal mechanisms, including:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Standard Contractual Clauses (SCCs):</strong> We have
                  entered into (or will enter into) SCCs, also known as EU Model
                  Clauses, with our third-party subprocessors to ensure your
                  data receives an adequate level of protection, as required by
                  EU law.
                </ListItem>
                <ListItem>
                  <strong>Adequacy Decisions:</strong> We may rely on an
                  Adequacy Decision from the European Commission, where
                  applicable, which recognizes a non-EEA country as providing an
                  equivalent level of data protection.
                </ListItem>
              </ul>
            </Section>

            <Section title="6. Data Processing Agreement (DPA)" id="dpa">
              <p>
                For our customers who are Data Controllers under GDPR, we offer
                a Data Processing Agreement (DPA) as required by Article 28.
                This DPA contractually governs our role as a Data Processor and
                outlines our commitments to data security, confidentiality, and
                compliance with your instructions. Our DPA is available upon
                request by contacting{" "}
                <a
                  href="mailto:support@replymaster.ai"
                  className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                >
                  support@replymaster.ai
                  <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                </a>
                .
              </p>
            </Section>

            <Section title="7. Data Security" id="security">
              <p>
                As detailed in our main Privacy Policy, we implement robust
                technical and organizational measures to protect personal data
                from unauthorized access, use, alteration, or destruction, in
                line with GDPR requirements.
              </p>
            </Section>

            <Section title="8. Contact Us" id="contact">
              <p>
                If you have any questions, concerns, or requests specifically
                related to this GDPR Compliance Statement or your data
                protection rights, please contact our data privacy team at:
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:support@replymaster.ai"
                  className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                >
                  support@replymaster.ai
                  <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                </a>
                .
              </p>
            </Section>
          </main>

          <footer className="mt-20 py-12 text-center text-gray-600 dark:text-gray-400 border-t-2 border-sky-200/70 dark:border-sky-700/30">
            <p className="text-base mb-2">
              &copy; {new Date().getFullYear()} {companyName}. All Rights
              Reserved.
            </p>
            <p className="text-sm">
              <a
                href="/refund-policy"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                Refund Policy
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
};
export default GdprCompliancePolicy;
