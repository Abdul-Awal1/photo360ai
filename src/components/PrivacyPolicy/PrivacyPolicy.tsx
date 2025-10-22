// pages/privacy-policy.js
"use client";

import {
  ChevronRightIcon,
  FileTextIcon,
  LockIcon,
  ExternalLinkIcon,
  MenuIcon, // Added for mobile menu
  XIcon, // Added for closing mobile menu
} from "lucide-react"; // Using LockIcon for privacy
import { useEffect, useState } from "react";

// Helper component for each section (reused from terms page, minor adjustments if needed)
const Section = ({ title, children, id }) => (
  <section
    id={id}
    className=" mb-12 p-6 sm:p-8 bg-white dark:bg-gray-800/90 rounded-xl shadow-xl transition-all duration-300 ease-in-out hover:shadow-2xl transform hover:-translate-y-1.5 border-l-4 border-transparent hover:border-sky-500 dark:hover:border-sky-400 group"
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

// Helper component for list items (reused from terms page)
const ListItem = ({ children, className }) => (
  <li className={`flex items-start py-1 ${className}`}>
    <ChevronRightIcon className="w-6 h-6 text-sky-600 dark:text-sky-400 mr-2.5 mt-1 flex-shrink-0 transform transition-transform duration-200 group-hover:translate-x-1" />
    <span className="flex-1">{children}</span>
  </li>
);

// Helper for sub-sections if needed, or just use paragraphs and strong tags within Section.
const SubSection = ({ title, children }) => (
  <div className="mt-6">
    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
      {title}
    </h3>
    <div className="space-y-3 text-gray-600 dark:text-gray-400">{children}</div>
  </div>
);

export default function PrivacyPolicyPage() {
  const companyName = "Reply Master AI";
  const effectiveDate = "October 22, 2025";

  const navItems = [
    { id: "info-collect", title: "1. Information We Collect" },
    { id: "how-use-info", title: "2. How We Use Your Information" },
    { id: "how-share-info", title: "3. How We Share Your Information" },
    { id: "data-security", title: "4. Data Security" },
    { id: "data-retention", title: "5. Data Retention" },
    { id: "data-protection-rights", title: "6. Your Data Protection Rights" },
    { id: "third-party-links", title: "7. Third-Party Links" },
    { id: "childrens-privacy", title: "8. Children's Privacy" },
    { id: "changes-policy", title: "9. Changes to This Privacy Policy" },
    { id: "contact-us", title: "10. Contact Us" },
  ];

  const [activeSection, setActiveSection] = useState("info-collect");
  const [isNavVisible, setIsNavVisible] = useState(false);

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
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  return (
    <>
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
        <div className="container mx-auto flex justify-between items-center px-4">
          <a
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            {/* Reply Master AI */}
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
            {/* Hamburger Menu Button - Visible on mobile screens */}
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
      {/* Main container */}
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-sky-900 dark:to-indigo-950 text-gray-800 dark:text-gray-200 font-inter p-4 sm:p-6 md:p-8 selection:bg-sky-300 selection:text-sky-900 dark:selection:bg-sky-700 dark:selection:text-white">
        {/* Mobile Navigation Overlay */}
        {isMobileNavOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={() => setIsMobileNavOpen(false)}
            aria-hidden="true"
          ></div>
        )}
        {/* Side Navigation (Table of Contents) */}
        <nav
          className={`
            fixed top-0 left-0 h-full w-80 p-6 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-2xl z-[60] border-r border-gray-200 dark:border-gray-700/50
            transition-transform duration-300 ease-in-out
            ${isMobileNavOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0 lg:block lg:fixed lg:top-[11%] lg:left-8  lg:h-auto lg:w-auto lg:max-w-[300px] lg:rounded-2xl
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
              Privacy Policy
            </h3>

            {/* Close button for mobile navigation */}
            <button
              onClick={() => setIsMobileNavOpen(false)}
              className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-white dark:hover:text-sky-300 p-2 rounded-md hover:bg-gradient-to-r hover:from-sky-600 hover:to-indigo-700
transition-colors"
              aria-label="Close navigation menu"
            >
              <XIcon className="w-6 h-6 " />
            </button>
          </div>
          <ul className="space-y-2.5 max-w-[250px] max-h-[calc(100vh-120px)] lg:max-h-[70vh] overflow-x-hidden">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`group flex items-center px-4 py-2.5 rounded-lg transition-all duration-250 ease-in-out text-sm font-medium
                  ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-sky-500 to-indigo-600 dark:from-sky-600 dark:to-indigo-700 text-white shadow-lg scale-105 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-800 ring-sky-400 dark:ring-sky-500"
                      : "text-gray-600 dark:text-gray-400 hover:bg-sky-100 dark:hover:bg-gray-700/80 hover:text-sky-700 dark:hover:text-sky-200 hover:pl-5"
                  }`}
                >
                  <ChevronRightIcon
                    className={`w-5 h-5 mr-2.5 transition-transform duration-250 ease-in-out
                  ${
                    activeSection === item.id
                      ? "rotate-90 text-white "
                      : "text-sky-400 dark:text-sky-500 group-hover:text-sky-600 dark:group-hover:text-sky-300 "
                  }`}
                  />
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container mx-auto max-w-8xl lg:pl-80 ">
          <header className="mb-16 text-center py-12 bg-gradient-to-tr gradient-bg-hero dark:from-emerald-700 dark:via-teal-800 dark:to-cyan-900 rounded-2xl shadow-2xl text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/25 backdrop-blur-sm opacity-80"></div>
            <div
              className="absolute inset-0 pattern-dots opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(currentColor 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            ></div>
            {/* Subtle pattern */}
            <div className="relative z-10 p-6">
              <LockIcon className="w-20 h-20 mx-auto mb-6 text-white/90 animate-pulse" />
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-md">
                Privacy Policy
              </h1>
              <p className="text-white/90 text-lg sm:text-xl">
                Last Updated: {effectiveDate}
              </p>
              <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
                Your privacy is critically important to us at {companyName}.
                This policy outlines how we collect, use, and protect your data.
              </p>
            </div>
          </header>

          <main className="space-y-16 pb-0">
            <Section title="Introduction" id="introduction-privacy">
              <p>
                At {companyName}, we are profoundly committed to protecting your
                privacy and the confidentiality of your personal data. This
                Privacy Policy serves as a comprehensive explanation of how{" "}
                {companyName} ("we," "us," or "our") meticulously collects,
                diligently uses, judiciously discloses, and robustly protects
                your personal data when you engage with our AI-powered platform
                for managing Facebook Pages, Instagram accounts, and WhatsApp
                Business Communications ("Service"). Our aim is to be fully
                transparent about our data practices, empowering you with the
                knowledge to make informed decisions about your privacy. We
                collect Facebook Page content (comments, posts), Instagram
                content (comments, DMs), and WhatsApp Business messages only to
                enable account owners to manage and respond via our app. We
                don't share or sell this data.
              </p>
              <p>
                By accessing, subscribing to, or otherwise utilizing our
                Service, you explicitly acknowledge and agree to the collection
                and use of your information in strict accordance with the
                principles and practices outlined in this policy. We urge you to
                read this document carefully to understand our unwavering
                commitment to your privacy and how we handle your valuable
                information.
              </p>
            </Section>

            <Section title="1. Information We Collect" id="info-collect">
              <p>
                To effectively provide, maintain, and continuously improve our
                Service, we collect various types of information. This
                collection is performed with a clear, legitimate purpose, always
                with your privacy and data security as our utmost priority. We
                only collect information that is directly relevant and necessary
                for the functionalities of {companyName}.
              </p>
              <SubSection title="1.1. Information You Provide Directly">
                <p>
                  This category encompasses personal data that you voluntarily
                  and directly submit to us during your interactions with the
                  Service. This information is essential for setting up your
                  account, managing your subscription, and enabling core
                  features.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Account Information:</strong> When you sign in for a{" "}
                    {companyName} account, we require and collect essential
                    identifying details, a valid and active email address (e.g.,
                    via Facebook, Google, or direct sign-up). This information
                    is fundamental for establishing and managing your unique
                    user account, authenticating your access to the Service, and
                    facilitating secure and direct communication between you and{" "}
                    {companyName} regarding your service.
                  </ListItem>
                  <ListItem>
                    <strong>Communication Data:</strong> When you initiate
                    contact with our dedicated support team, send us inquiries,
                    provide valuable feedback, report issues, or engage in any
                    form of direct communication with us (via email), we collect
                    the content of these communications. This includes the text
                    of your emails and any other information or attachments you
                    choose to share. This data is vital for us to understand
                    your needs, provide accurate assistance, resolve your
                    queries efficiently, and continuously improve our customer
                    service and product offerings.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="1.2. Information Collected from Facebook (via API)">
                <p>
                  When you securely connect your Facebook Page to {companyName},
                  you explicitly authorize us, through Facebook's official and
                  secure Application Programming Interface (API), to access and
                  process specific data related to your Facebook Page. This
                  access is strictly governed by the permissions you grant
                  during the connection process and is solely for the purpose of
                  enabling and delivering our Service's core functionalities.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Page Information:</strong> We collect essential
                    identifying information about your Facebook Page, including
                    its unique Facebook Page ID, the official Page Name, and
                    publicly available profile information associated with that
                    page (e.g., profile picture, category). This data allows us
                    to correctly identify, link, and manage the appropriate
                    Facebook Page(s) within our system.
                  </ListItem>
                  <ListItem>
                    <strong>Post Comments:</strong> We access the content of
                    comments made on your Facebook Page posts. This includes the
                    actual text of the comment, the timestamp of its creation,
                    and, where available and permitted by Facebook's API and the
                    commenter's privacy settings, the public profile information
                    of the commenter (such as their displayed name and Facebook
                    Page-Scoped User ID PSID). This granular data is absolutely
                    essential for our AI to accurately understand the context of
                    the comment and generate appropriate automated replies.
                  </ListItem>
                  <ListItem>
                    <strong>Interaction Metadata:</strong> Beyond the content
                    itself, we collect various metadata related to these
                    interactions. This includes precise timestamps (indicating
                    when a comment was posted or updated), and other contextual
                    data relevant to the interaction on your page (post ID).
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="1.3. Information Collected from Instagram (via API)">
                <p>
                  When you securely connect your Instagram Business or Creator
                  Account to {companyName}, you explicitly authorize us, through
                  Meta's official and secure Instagram Graph API, to access and
                  process specific data related to your Instagram account. This
                  access is strictly for the purpose of enabling our Service.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Instagram Account Information:</strong> We collect
                    essential identifying information about your Instagram
                    Account, including its unique Instagram Account ID,
                    username, and public profile information (e.g., profile
                    picture).
                  </ListItem>
                  <ListItem>
                    <strong>Public Comments:</strong> We access the content of
                    comments made on your Instagram posts and Reels. This
                    includes the comment text, timestamp, and the public profile
                    information of the commenter (such as their username and
                    Instagram User ID).
                  </ListItem>
                  <ListItem>
                    <strong>Direct Messages (DMs):</strong> To automate DM
                    replies, we access the content of Direct Messages sent to
                    your account. This includes the message content (text,
                    media, links), timestamp, and the sender's profile
                    information (username, Instagram User ID).
                  </ListItem>
                  <ListItem>
                    <strong>Interaction Metadata:</strong> We collect metadata
                    related to comments and DMs, including timestamps and
                    associated post/message IDs, to ensure timely and accurate
                    responses.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="1.4. Information Collected from WhatsApp (via API)">
                <p>
                  When you securely connect your WhatsApp Business Account
                  (WABA) to {companyName}, you authorize us, through Meta's
                  official WhatsApp Business API, to access and process specific
                  data related to your business communications.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>WABA Information:</strong> We collect identifying
                    information about your WABA, including the WABA ID, the
                    associated phone number(s), and your business's display
                    name.
                  </ListItem>
                  <ListItem>
                    <strong>Message Content:</strong> We access the content of
                    incoming messages sent to your WABA phone number by
                    end-users. This includes text, media (images, videos,
                    documents), and other attachment types, which are necessary
                    for our AI to understand the user's query and generate an
                    appropriate response.
                  </ListItem>
                  <ListItem>
                    <strong>Contact Information:</strong> We process the
                    end-user's phone number and their WhatsApp profile name (if
                    available) to receive their message and send a reply.
                  </ListItem>
                  <ListItem>
                    <strong>Message Metadata:</strong> We collect metadata such
                    as message timestamps, message IDs, and read/delivered
                    receipts to manage the conversation flow and provide
                    analytics.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="1.5. Automatically Collected Information (Usage Data)">
                <p>
                  As you access, navigate, and interact with our Service,
                  certain technical and usage-related information is
                  automatically collected. This data is crucial for us to
                  understand how the Service is being utilized, diagnose
                  technical issues, optimize performance, and continuously
                  improve the user experience.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Log Data:</strong> Our servers automatically record
                    standard information that your browser sends. This "Log
                    Data" may include your Internet Protocol (IP) address,
                    browser type and version, operating system, the referring
                    URL, the specific pages of our Service that you visit, the
                    precise time and date of your visit, and other diagnostic
                    data.
                  </ListItem>
                  <ListItem>
                    <strong>Service Interaction Data:</strong> We collect
                    specific, anonymized, or pseudonymized data related to how
                    you interact with the features within {companyName}. This
                    includes information about which features you access, the
                    settings you configure, the frequency and volume of AI
                    responses generated, and the outcomes of sentiment analysis.
                  </ListItem>
                </ul>
              </SubSection>
            </Section>

            <Section title="2. How We Use Your Information" id="how-use-info">
              <p>
                The information we collect is utilized for specific, legitimate,
                and transparent purposes, all aimed at delivering, enhancing,
                securing, and improving the {companyName} Service.
              </p>
              <SubSection title="2.1. To Provide and Maintain the Service">
                <p>
                  The primary use of your information is to ensure the seamless
                  operation and delivery of {companyName}'s core
                  functionalities.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Operation and Delivery:</strong> Your data is
                    indispensable for powering the automated reply to system for
                    your Facebook Page comments, Instagram comments and DMs, and
                    WhatsApp Business messages; enabling real-time sentiment
                    detection on these interactions; and sending timely
                    notifications to your designated administrators.
                  </ListItem>
                  <ListItem>
                    <strong>Account Management and Support:</strong> Your
                    account information is used to securely manage your
                    subscription, authenticate your access to the dashboard, and
                    provide you with responsive and personalized customer
                    support.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="2.2. To Improve and Personalize the Service">
                <p>
                  We are committed to continuously enhancing {companyName},
                  making it more efficient, accurate, and tailored to your
                  evolving needs.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Usage Pattern Analysis:</strong> By analyzing
                    aggregated and anonymized usage data, we gain insights into
                    how users interact with the Service, helping us identify
                    popular features and areas for improvement.
                  </ListItem>
                  <ListItem>
                    <strong>AI Enhancement:</strong> We analyze aggregated and
                    anonymized interaction logs and sentiment data to refine our
                    AI algorithms and models. This enhances the accuracy,
                    relevance, and naturalness of AI-generated responses.
                  </ListItem>
                  <ListItem>
                    <strong>Feature Development:</strong> Insights from data
                    analysis guide our research and development efforts,
                    ensuring new features align with actual user needs.
                  </ListItem>
                  <ListItem>
                    <strong>Personalization:</strong> We may use your usage data
                    and configured settings to personalize your experience
                    within the {companyName} dashboard, such as by recommending
                    specific AI configurations.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="2.3. For Communication">
                <p>
                  We use your contact information to communicate with you
                  effectively regarding the Service.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Inquiry and Support Responses:</strong> We use your
                    communication data to respond directly to your inquiries,
                    provide technical support, and address any concerns.
                  </ListItem>
                  <ListItem>
                    <strong>Marketing and Promotional Communications:</strong>{" "}
                    With your explicit consent, we may send you marketing
                    communications about new features, special offers, or
                    product updates. You retain the full right to opt-out of
                    these communications at any time.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="2.4. For Analytics and Research">
                <p>
                  Data analysis and research are crucial components of our
                  commitment to innovation.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Trend Monitoring:</strong> We monitor and analyze
                    overall trends and usage patterns across our user base to
                    inform our strategic decisions.
                  </ListItem>
                  <ListItem>
                    <strong>Research and Development:</strong> We conduct
                    internal research based on aggregated and anonymized data to
                    improve our AI models and develop innovative features.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="2.5. For Security and Legal Compliance">
                <p>
                  Protecting the integrity of our Service and ensuring legal
                  compliance are paramount.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Security Incident Management:</strong> We use
                    collected data to detect, prevent, investigate, and address
                    technical issues, fraudulent activities, or security
                    incidents.
                  </ListItem>
                  <ListItem>
                    <strong>Legal and Terms Enforcement:</strong> We process
                    information as necessary to comply with applicable legal
                    obligations and to enforce our Terms and Conditions.
                  </ListItem>
                </ul>
              </SubSection>
            </Section>

            <Section
              title="3. How We Share Your Information"
              id="how-share-info"
            >
              <p>
                We are deeply committed to minimizing data sharing. We do not
                sell your personal data to third parties. We may share your
                information with carefully selected third parties only under the
                following limited circumstances:
              </p>
              <SubSection title="3.1. With Service Providers">
                <p>
                  We engage trusted third-party companies to perform essential
                  functions that facilitate our Service. These providers are
                  contractually bound to protect your data and use it only for
                  the purposes for which they were engaged.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Cloud Hosting Providers:</strong> We utilize
                    leading, globally recognized cloud hosting providers (e.g.,
                    Google Cloud) for secure data storage and infrastructure.
                  </ListItem>
                  <ListItem>
                    <strong>AI Model Providers:</strong> {companyName} relies on
                    advanced AI models from third-party providers, such as
                    OpenAI (for their GPT-4 API), to process text and generate
                    AI responses. <strong>Important Note on OpenAI:</strong> We
                    configure our API calls to adhere strictly to OpenAI's
                    privacy settings for API usage. Data sent to OpenAI via
                    their API for processing your requests is not used by OpenAI
                    to train their models.
                  </ListItem>
                  <ListItem>
                    <strong>Analytics Providers:</strong> We may use reputable
                    analytics services (e.g., Google Analytics) to monitor and
                    analyze Service usage trends, typically processing
                    aggregated or anonymized data.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="3.2. For Legal Reasons">
                <p>
                  We may disclose your information if we believe, in good faith,
                  that such action is necessary to:
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    Comply with a legal obligation (e.g., a valid subpoena or
                    court order).
                  </ListItem>
                  <ListItem>
                    Protect and defend the rights, property, or safety of{" "}
                    {companyName}, our users, or the public.
                  </ListItem>
                  <ListItem>
                    Prevent or investigate possible wrongdoing, fraud, or
                    security incidents.
                  </ListItem>
                  <ListItem>Enforce our Terms and Conditions.</ListItem>
                </ul>
              </SubSection>
              <SubSection title="3.3. Business Transfers">
                <p>
                  In the event that {companyName} is involved in a merger,
                  acquisition, or asset sale, your personal data may be
                  transferred as part of that transaction. We will provide you
                  with prior notice via email or a prominent announcement on our
                  Service of any such change in ownership or control of your
                  personal data.
                </p>
              </SubSection>
            </Section>

            <Section title="4. Data Security" id="data-security">
              <p>
                The security of your personal data is a paramount concern. We
                implement and maintain reasonable and appropriate technical and
                organizational measures designed to protect your data from
                unauthorized access, use, alteration, or destruction. Key
                measures include:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  <strong>Secure Servers and Encryption:</strong> We utilize
                  highly secure servers and employ industry-standard encryption
                  protocols (e.g., SSL/TLS) for all data in transit. Where
                  feasible, data is also encrypted at rest.
                </ListItem>
                <ListItem>
                  <strong>Access Controls and Authentication:</strong> We
                  implement strict access controls. Access to your personal data
                  is limited only to authorized employees who have a legitimate
                  business need to access it.
                </ListItem>
                <ListItem>
                  <strong>Regular Security Audits and Updates:</strong> Our
                  systems undergo regular security audits and vulnerability
                  assessments. We continuously monitor for security threats and
                  promptly apply updates.
                </ListItem>
                <ListItem>
                  <strong>Leveraging Third-Party Security:</strong> We leverage
                  the advanced security infrastructure provided by our trusted
                  third-party service providers (e.g., Google Cloud).
                </ListItem>
              </ul>
              <p className="mt-4">
                However, no method of transmission over the Internet or method
                of electronic storage is 100% secure. While we strive to use
                commercially acceptable means to protect your personal data, we
                cannot guarantee its absolute security.
              </p>
            </Section>

            <Section title="5. Data Retention" id="data-retention">
              <p>
                We adhere to a strict data retention policy. We retain your
                personal data only for as long as is necessary to fulfill the
                specific purposes for which it was collected, as outlined in
                this Privacy Policy. This includes retaining data to:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  Provide the Service and maintain your active account.
                </ListItem>
                <ListItem>Resolve disputes or enforce our agreements.</ListItem>
                <ListItem>
                  Fulfill legitimate business interests (e.g., service
                  improvement, fraud prevention).
                </ListItem>
              </ul>
              <p className="mt-4">
                The specific retention periods depend on the context. For
                example:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  Account information is retained as long as your account is
                  active.
                </ListItem>
                <ListItem>
                  Interaction data (Facebook comments, Instagram comments and
                  DMs, WhatsApp messages) and knowledge base content are
                  retained for the duration of your active subscription to
                  support service functionality (e.g., AI responses, analytics).
                </ListItem>
              </ul>
              <p className="mt-4">
                Upon account termination or request, we will securely delete or
                anonymize your personal data and service data (including all
                Facebook, Instagram, and WhatsApp interactions) in accordance
                with our retention schedule. You may request the deletion of
                your data at any time by contacting us at
                support@replymaster.ai. Deletion requests are processed within
                30 days, and users will receive written confirmation once
                completed.
              </p>
            </Section>

            <Section
              title="6. Your Data Protection Rights"
              id="data-protection-rights"
            >
              <p>
                Depending on your geographical location and applicable data
                protection laws (such as GDPR or CCPA), you may have specific
                rights regarding your personal data:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  <strong>Right to Access:</strong> You have the right to
                  request copies of the personal data we hold about you.
                </ListItem>
                <ListItem>
                  <strong>Right to Rectification:</strong> You have the right to
                  request that we correct any information you believe is
                  inaccurate or incomplete.
                </ListItem>
                <ListItem>
                  <strong>Right to Erasure (Right to be Forgotten):</strong> You
                  have the right to request that we erase your personal data
                  under certain conditions.
                </ListItem>
                <ListItem>
                  <strong>Right to Restrict Processing:</strong> You have the
                  right to request that we restrict the processing of your
                  personal data under certain conditions.
                </ListItem>
                <ListItem>
                  <strong>Right to Object to Processing:</strong> You have the
                  right to object to our processing of your personal data under
                  certain conditions.
                </ListItem>
                <ListItem>
                  <strong>Right to Data Portability:</strong> You have the right
                  to request that we transfer the data we have collected to
                  another organization, or directly to you, in a structured,
                  machine-readable format.
                </ListItem>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, please contact us using the
                contact information in Section 10. We will respond to all
                legitimate requests within 30 days. We may need to verify your
                identity before fulfilling your request.
              </p>
            </Section>

            <Section title="7. Third-Party Links" id="third-party-links">
              <p>
                Our Service may contain links to other websites or services not
                operated by us, such as links to Meta's policies (for Facebook,
                Instagram, and WhatsApp), OpenAI's documentation, or external
                resources. If you click on a third-party link, you will be
                directed to that third party's site. We strongly advise you to
                review the Privacy Policy of every external site you visit. We
                have no control over and assume no responsibility for the
                content, privacy policies, or practices of any third-party sites
                or services.
              </p>
            </Section>

            <Section title="8. Children's Privacy" id="childrens-privacy">
              <p>
                Our Service is strictly not intended for use by individuals
                under the age of 18. We do not knowingly collect personally
                identifiable information from anyone under 18. Our Service is
                designed for businesses and adult users who manage Facebook
                Pages, Instagram accounts, and WhatsApp Business accounts. If
                you are a parent or guardian and become aware that your child
                has provided us with personal data, please contact us
                immediately. If we become aware that we have collected personal
                data from children without verification of parental consent, we
                will take prompt steps to remove that information from our
                servers.
              </p>
            </Section>

            <Section
              title="9. Changes to This Privacy Policy"
              id="changes-policy"
            >
              <p>
                We reserve the right to update or modify this Privacy Policy
                from time to time to reflect changes in our practices, legal
                requirements, or service offerings. We will notify you of any
                material changes by posting the new Privacy Policy on this page
                and updating the "Last Updated" date at the top. For significant
                changes, we may also provide more prominent notice (e.g.,
                in-Service announcements). We encourage you to review this
                Privacy Policy periodically. Your continued use of the Service
                after any modifications constitutes your acceptance of the
                revised Privacy Policy.
              </p>
            </Section>

            <Section title="10. Contact Us" id="contact-us">
              <p>
                If you have any questions, concerns, or comments regarding this
                Privacy Policy, or if you wish to exercise any of your data
                protection rights, please do not hesitate to contact us.
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:support@replymaster.ai"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    {" "}
                    support@replymaster.ai{" "}
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                </ListItem>
                <ListItem>
                  <strong>Website:</strong>{" "}
                  <a
                    href="https://replymaster.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    {" "}
                    https://replymaster.ai/{" "}
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                </ListItem>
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
                href="/refund-policy"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                Refund Policy
              </a>
              <span className="mx-1.5 text-gray-400 dark:text-gray-600">|</span>
              <a
                href="/gdpr-policy"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                GDPR Compliance Policy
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
                href="#introduction-privacy"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                Back to Top
              </a>
            </p>
            <p className="text-xs mt-6 text-gray-500 dark:text-gray-500">
              This Privacy Policy was last updated on {effectiveDate}.
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}
