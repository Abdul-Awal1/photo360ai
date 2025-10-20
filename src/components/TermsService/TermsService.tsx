// pages/terms-and-conditions.js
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
import Link from "next/link";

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

export default function TermsAndConditionsPage() {
  const companyName = "Reply Master AI";
  const effectiveDate = "July 8, 2025";

  const navItems = [
    // { id: "introduction", title: "1. Introduction" },
    { id: "acceptance", title: "1. Acceptance of Terms" },
    { id: "services", title: "2. Description of Services" },
    { id: "user-accounts", title: "3. User Accounts and Access" },
    { id: "subscription-fees", title: "4. Subscription, Fees, and Payment" },
    { id: "your-content", title: "5. Your Content and Data" },
    { id: "acceptable-use", title: "6. Acceptable Use Policy" },
    { id: "intellectual-property", title: "7. Intellectual Property" },
    { id: "third-party", title: "8. Third-Party Services" },
    { id: "disclaimers", title: "9. Disclaimers and Limitation of Liability" },
    { id: "indemnification", title: "10. Indemnification" },
    { id: "termination", title: "11. Termination" },
    { id: "governing-law", title: "12. Governing Law and Dispute Resolution" },
    { id: "changes", title: "13. Changes to Terms" },
    { id: "general-provisions", title: "14. General Provisions" },
    { id: "contact", title: "15. Contact Information" },
  ];

  const [activeSection, setActiveSection] = useState("introduction");
  const [isNavVisible, setIsNavVisible] = useState(false); // For nav animation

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
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  return (
    <>
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0 ">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-[150px] sm:w-[232px] h-8"
            />
            {/* Reply Master AI */}
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm  text-white hover:underline">
              Back to Home
            </Link>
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
        {/* Floating Navigation for Larger Screens */}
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
            {/* Close button for mobile navigation */}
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
                  onClick={() => setIsMobileNavOpen(false)} // Close nav on item click for better UX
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
          {/* Adjust left padding for large screens due to nav */}
          {/* Header Section */}
          <header className="mb-16 text-center py-12 bg-gradient-to-tr gradient-bg-hero dark:from-sky-700 dark:via-indigo-800 dark:to-purple-900 rounded-2xl shadow-2xl text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/25 backdrop-blur-sm opacity-80"></div>
            <div
              className="absolute inset-0 pattern-dots opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(currentColor 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
            ></div>{" "}
            {/* Subtle pattern */}
            <div className="relative z-10 p-6">
              <ShieldCheckIcon className="w-20 h-20 mx-auto mb-6 text-white/90 animate-pulse" />
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-md">
                Terms of Service
              </h1>
              <p className="text-white/90 text-lg sm:text-xl">
                Last Updated: {effectiveDate}
              </p>
              <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
                Welcome to {companyName}. Your use of our services is governed
                by these terms. Please read them thoroughly.
              </p>
            </div>
          </header>
          {/* Main Content Area */}
          <main className="space-y-16">
            {/* Introduction Section */}
            <Section title="Introduction" id="introduction">
              <p>
                Welcome to {companyName}! These Terms and Conditions ("Terms")
                govern your access to and use of the {companyName} SaaS platform
                ("Service"), an AI-powered Facebook Page Manager that automates
                replies to comments, detects negative feedback, and notifies
                administrators in real-time.
              </p>
              <p>
                By accessing or using our Service, you agree to be bound by
                these Terms. If you do not agree to these Terms, you may not use
                our Service. It is crucial that you read these Terms carefully
                as they constitute a legally binding agreement between you and{" "}
                {companyName}.
              </p>
            </Section>

            {/* Acceptance of Terms Section */}
            <Section title="1. Acceptance of Terms" id="acceptance">
              <p>
                <strong>1.1. Agreement:</strong> By creating an account,
                accessing, Browse, or otherwise using any part of the{" "}
                {companyName} Service, you explicitly confirm that you have
                thoroughly read, fully understood, and unequivocally agree to be
                bound by these Terms, including any and all future
                modifications, updates, or amendments that may be made from time
                to time. This agreement represents a legally binding contract
                that outlines your rights and obligations when interacting with
                our Service. Your continued use of the Service after any changes
                to these Terms are posted or communicated signifies your
                complete and unconditional acceptance of the new Terms.
              </p>
              <p>
                <strong>1.2. Eligibility:</strong> To be eligible to use the
                Service, you must be at least 18 years old and possess the full
                legal capacity to enter into a binding agreement. By using the
                Service, you represent and warrant that you meet this age
                requirement and have the legal authority to do so. If you are
                accessing or using the Service on behalf of a company,
                corporation, organization, government agency, or any other legal
                entity, you further represent and warrant that you have the full
                legal authority to bind that entity to these Terms. In such
                instances, the terms "you" and "your" as used throughout this
                document will refer to that entity, and you acknowledge that you
                are personally bound by these Terms even if acting on behalf of
                a third party.
              </p>
            </Section>

            {/* Description of Services Section */}
            <Section title="2. Description of Services" id="services">
              <p>
                {companyName} is a sophisticated and innovative
                Software-as-a-Service (SaaS) platform meticulously engineered to
                streamline, automate, and significantly enhance the management
                of Facebook Pages for businesses, brands, public figures, and
                individuals. Our Service strategically leverages cutting-edge
                artificial intelligence technologies to automate key aspects of
                social media interaction, thereby optimizing engagement and
                operational efficiency. Key functionalities provided by{" "}
                {companyName} include:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>2.1 Automated Replies:</strong> Our proprietary
                  AI-powered engine is designed to intelligently generate and
                  post relevant, context-aware, and human-like responses
                  directly to comments on your designated Facebook Page posts.
                  Providing instant, accurate, and appropriate replies to a wide
                  range of user inquiries. This comprehensive automation aims to
                  maintain consistently high engagement levels, foster positive
                  customer relations, and significantly reduce the manual
                  workload typically associated with active social media
                  management.
                </ListItem>
                <ListItem>
                  <strong>2.2 Negative Feedback Detection:</strong> The Service
                  incorporates advanced real-time sentiment analysis technology.
                  This system continuously monitors all incoming comments on
                  your connected Facebook Pages for negative tones, critical
                  language, expressions of dissatisfaction, or potentially
                  damaging content. This proactive detection mechanism is
                  meticulously designed to swiftly identify and flag feedback
                  that may pose a risk to your brand's reputation, allowing for
                  timely intervention.
                </ListItem>
                <ListItem>
                  <strong>2.3 Real-time Notifications:</strong> Upon the
                  immediate detection of negative feedback (as identified by our
                  sentiment analysis system) or other critical events that you
                  have configured within your AI settings, the Service sends
                  instant, real-time alerts. These notifications are dispatched
                  to designated page administrators via preferred channels
                  (e.g., in-dashboard alerts), ensuring that human oversight can
                  be exercised swiftly to address sensitive situations, mitigate
                  potential crises, and protect your brand's public image.
                </ListItem>
                <ListItem>
                  <strong>2.4 Knowledge Base Integration:</strong> Users are
                  empowered with the ability to upload, input, and "train" the
                  AI with a custom, proprietary knowledge base. This knowledge
                  base can contain a wealth of business-specific information,
                  including frequently asked questions (FAQs), detailed product
                  descriptions, comprehensive service outlines, company
                  policies, and other relevant data. This deep integration
                  enables the AI to provide highly accurate, consistent, and
                  on-brand answers to a broad spectrum of user queries, acting
                  as a virtual expert for your business.
                </ListItem>
                <ListItem>
                  <strong>2.5 Analytics Dashboard:</strong> The Service provides
                  a comprehensive and intuitive analytics dashboard. This
                  centralized interface offers an insightful overview of your
                  AI's performance, key engagement metrics, detailed comment
                  volume trends, sentiment distribution (positive, neutral,
                  negative), and other relevant operational data. This dashboard
                  serves as a vital tool for monitoring the effectiveness of the
                  AI, identifying areas for strategic improvement, and gaining
                  actionable insights into your Facebook Page's interactions.
                </ListItem>
                <ListItem>
                  <strong>2.6 Page Management Interface:</strong> {companyName}{" "}
                  includes a user-friendly and intuitive interface that
                  facilitates the secure connection, efficient management, and
                  straightforward disconnection of multiple Facebook Pages. This
                  centralized control panel simplifies the administration of
                  your various social media presences, allowing for streamlined
                  operations across all your connected assets.
                </ListItem>
                <ListItem>
                  <strong>2.7 AI Configuration:</strong> The platform offers
                  robust and granular customization options for tailoring the
                  AI's behavior to precisely match your brand's unique voice and
                  operational needs. You can fine-tune the AI's response tone
                  (e.g., helpful, formal, friendly, concise), define specific
                  keywords or phrases to monitor for heightened sensitivity or
                  specific actions, and enable or disable various auto-reply
                  functionalities as needed to align perfectly with your overall
                  communication strategy.
                </ListItem>
                <ListItem>
                  <strong>
                    2.8 AI Response Handling for Diverse Content Types:
                  </strong>{" "}
                  {companyName} is designed to adapt to a wide array of content
                  and page types. While our AI is highly configurable, your
                  responsibility for content generated on your behalf and
                  compliance with platform policies remains paramount.
                </ListItem>
                <ListItem>
                  <strong>
                    2.8.1 Handling Political Comments (on Political Pages):
                  </strong>{" "}
                  For Facebook Pages primarily focused on political discourse,
                  our AI can be configured to respond based on the specific
                  knowledge base and tone guidelines you provide. It is crucial
                  for users to understand that while the AI can process and
                  respond to political comments, it operates based on the data
                  it is trained on and your defined configurations.{" "}
                  {companyName} does not endorse any political stance and relies
                  solely on user-provided context. Users are solely responsible
                  for ensuring that AI-generated responses to political comments
                  comply with all applicable laws, ethical guidelines, and
                  Facebook's Community Standards regarding political content,
                  misinformation, and hate speech. We strongly recommend careful
                  review and configuration for such pages.
                </ListItem>
                <ListItem>
                  <strong>2.8.2 Handling Critical Page Comments:</strong> Our
                  Service is equipped with "Negative Feedback Detection"
                  capabilities to identify critical or negative comments. The AI
                  can be configured to respond to such comments in a pre-defined
                  manner (e.g., politely acknowledging the feedback, offering to
                  resolve the issue privately, or escalating the comment for
                  immediate human review via real-time notifications). This
                  functionality is designed to help mitigate potential
                  reputational damage and ensure timely customer service.
                </ListItem>
                <ListItem>
                  <strong>
                    2.8.3 Handling Adult Page or Content Comments:
                  </strong>{" "}
                  {companyName} strictly adheres to Facebook's Platform Policies
                  and Community Standards, which prohibit certain types of adult
                  content. Our AI is{" "}
                  <strong>
                    not designed or intended to generate, promote, or facilitate
                    the dissemination of explicit, illegal, or inappropriate
                    adult content.{" "}
                  </strong>
                  If your Facebook Page deals with adult content, you are solely
                  responsible for ensuring that all content on your page, and
                  any AI-generated responses, fully comply with Facebook's
                  policies and all applicable laws and regulations. Our AI
                  models are generally configured to avoid generating sexually
                  explicit or highly inappropriate content. Any attempts to use
                  the Service to generate or disseminate content that violates
                  these policies or laws may lead to immediate account
                  suspension or termination, as outlined in our Acceptable Use
                  Policy (Section 6). We strongly advise against using the AI to
                  interact with or generate responses for content that is on the
                  borderline of or violates Facebook's adult content policies,
                  and human oversight is absolutely essential for such pages.
                </ListItem>
              </ul>
            </Section>

            {/* User Accounts and Access Section */}
            <Section title="3. User Accounts and Access" id="user-accounts">
              <p>
                <strong>3.1. Account Creation:</strong> To fully access and
                utilize the extensive features and functionalities offered by
                the Service, you are required to complete a Sign in process and
                login to an account via Facebook. You explicitly agree to
                provide information that is accurate, truthful, current, and
                complete throughout the entire Sign in process and during your
                ongoing use of the Service. Furthermore, you commit to promptly
                updating your account information to ensure it remains accurate,
                current, and complete at all times. Failure to provide or
                maintain accurate, current, and complete information, or
                providing false or misleading information, may result in the
                immediate suspension or termination of your account and access
                to the Service.
              </p>
              <p>
                <strong>3.2. Account Security:</strong> You are solely and
                exclusively responsible for maintaining the strict
                confidentiality and security of your account login credentials,
                including your username, password, and any other authentication
                details. You bear full and complete responsibility for all
                activities that occur under your account, regardless of whether
                such activities were authorized by you. You agree to notify{" "}
                {companyName} immediately, and in no event later than 24 hours,
                of any unauthorized use of your account, any suspected or actual
                breach of your account security, or any other security concern
                that may arise. {companyName} cannot and will not be held liable
                for any loss or damage arising from your failure to comply with
                this critical security obligation.
              </p>
              <p>
                <strong>3.3. Access Tokens:</strong> You acknowledge and fully
                understand that connecting your Facebook Page(s) to{" "}
                {companyName} necessitates granting specific permissions and
                providing Facebook Page Access Tokens to the Service. These
                tokens are crucial as they enable {companyName} to access,
                monitor, and interact with your Facebook Page(s) on your behalf,
                strictly as authorized by Facebook's Graph API. You are solely
                responsible for ensuring the ongoing security and integrity of
                these tokens. You agree to promptly revoke any compromised
                tokens directly through your Facebook account settings and to
                immediately update or re-authenticate your connection within{" "}
                {companyName} if your Facebook account, page, or any associated
                security measures are compromised.
              </p>
            </Section>

            {/* Subscription, Fees, and Payment Section */}
            <Section
              title="4. Subscription, Fees, and Payment"
              id="subscription-fees"
            >
              <p>
                <strong>Free Trial:</strong> Should you choose to opt for a free
                trial, you will be granted temporary, limited access to a subset
                of the Service's features for a specified duration, as
                explicitly outlined during the trial sign-up process. This trial
                is intended to allow you to evaluate the Service's capabilities.
                At the conclusion of the trial period, your access to the trial
                features may be automatically terminated, or your account may be
                seamlessly converted to a paid subscription if you have
                explicitly chosen to subscribe to a paid plan and provided valid
                payment information.
              </p>
              <p>
                <strong>Subscription Plans:</strong> Details regarding our
                subscription plans, including features, pricing, and billing
                cycles, will be made available on our official website's pricing
                page and within your account settings. By subscribing to a plan,
                you agree to pay all applicable fees as described.
              </p>
            </Section>

            {/* Your Content and Data Section */}
            <Section title="5. Your Content and Data" id="your-content">
              <p>
                <strong>5.1. Your Content:</strong> You retain all ownership
                rights, title, and interest in and to all content, data,
                information, and materials that you provide, upload, transmit,
                store, or otherwise make available through the Service. This
                includes, but is not limited to, Facebook comments and any
                information or data you input into the knowledge base for AI
                training ("Your Content"). We do not claim any ownership rights
                over Your Content.
              </p>
              <p>
                <strong>5.2. License to {companyName}:</strong> To enable us to
                fully operate, provide, maintain, improve, and develop the
                Service, you hereby grant {companyName} a worldwide,
                non-exclusive, royalty-free, fully paid, transferable, and
                sublicensable license to use, reproduce, distribute, modify,
                adapt, publish, and display Your Content. This license is
                granted solely for the specific purpose of performing the
                Service's functionalities, which includes, but is not limited
                to, AI processing of interactions, generating appropriate
                replies, conducting analytics, and displaying reports within
                your dashboard. This license will automatically terminate upon
                the termination of your account, except for data that has been
                anonymized or aggregated, which may be retained for analytical
                purposes in accordance with our Privacy Policy.
              </p>
              <p>
                <strong>5.3. AI Training:</strong> We understand and respect the
                sensitivity surrounding data usage for AI model training.{" "}
                {companyName} explicitly states that we do not use Your Content
                to train our underlying AI models (e.g., GPT-4) or any other
                proprietary AI models that we develop, unless explicitly stated
                and agreed upon in a separate, specific agreement with you or
                through a clearly defined opt-in feature within the Service.
                Data that is sent to third-party AI API providers, such as
                OpenAI, for the sole purpose of processing your specific
                requests (e.g., generating a reply to a particular comment), is
                subject to the respective third-party provider's data usage
                policies. We configure our API calls to adhere to the default
                privacy settings of these providers, which are generally
                designed to prevent your data from being used for their general
                model training.
              </p>
              <p>
                <strong>5.4. Data Accuracy:</strong> You are solely and
                exclusively responsible for the accuracy, quality, integrity,
                legality, reliability, and appropriateness of all Your Content.
                This includes ensuring that Your Content does not violate any
                third-party rights, including intellectual property or privacy
                rights. {companyName} is not responsible for any errors,
                omissions, or inaccuracies in Your Content, nor for any
                consequences, liabilities, or damages arising directly or
                indirectly from inaccurate, incomplete, or inappropriate data
                provided by you.
              </p>
            </Section>

            {/* Acceptable Use Policy Section */}
            <Section title="6. Acceptable Use Policy" id="acceptable-use">
              <p>
                You agree that your use of the Service will strictly adhere to
                this Acceptable Use Policy. Any violation of this policy may
                result in immediate suspension or termination of your account
                and access to the Service, without refund. You agree not to use
                the Service to:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Violate Laws:</strong> Engage in any activity that
                  violates any applicable local, state, national, or
                  international law or regulation, or any order of a court or
                  governmental authority. This includes, but is not limited to,
                  laws related to privacy, data protection, intellectual
                  property, and consumer protection.
                </ListItem>
                <ListItem>
                  <strong>Harmful Conduct:</strong> Engage in any activity that
                  is harmful, fraudulent, deceptive, threatening, abusive,
                  harassing, defamatory, libelous, vulgar, obscene, invasive of
                  another's privacy, hateful, racially or ethnically
                  objectionable, or otherwise objectionable, as determined by{" "}
                  {companyName}'s sole discretion.
                </ListItem>
                <ListItem>
                  <strong>Spamming/Unauthorized Solicitation:</strong> Transmit
                  any unsolicited or unauthorized advertising, promotional
                  materials, junk mail, spam, chain letters, pyramid schemes, or
                  any other form of unauthorized solicitation.
                </ListItem>
                <ListItem>
                  <strong>Impersonation:</strong> Impersonate any person or
                  entity, or falsely state or otherwise misrepresent your
                  affiliation with a person or entity. This includes creating
                  fake accounts or using the AI to mimic individuals without
                  their consent.
                </ListItem>
                <ListItem>
                  <strong>Service Interference:</strong> Interfere with or
                  disrupt the integrity or performance of the Service or data
                  contained therein, or attempt to decipher, decompile, reverse
                  engineer, or otherwise discover the source code of any
                  transmissions to or from the servers running the Service.
                </ListItem>
                <ListItem>
                  <strong>Unauthorized Access:</strong> Attempt to gain
                  unauthorized access to the Service or its related systems or
                  networks, or any other accounts, computer systems, or networks
                  connected to the Service, through hacking, password mining, or
                  any other illicit means.
                </ListItem>
                <ListItem>
                  <strong>Facebook Policy Violations:</strong> Use the Service
                  for any purpose that violates Facebook's Platform Policies,
                  Facebook's Terms of Service, or Facebook's Community
                  Standards. You are solely and exclusively responsible for
                  ensuring that your use of {companyName}, and all content
                  generated or managed through it on your behalf, fully complies
                  with all applicable Facebook policies and guidelines. Any
                  violation of Facebook's policies by your use of the Service is
                  your sole responsibility.
                </ListItem>
                <ListItem>
                  <strong>Prohibited Content Generation:</strong> Generate,
                  disseminate, or promote content that is hateful,
                  discriminatory, promotes violence, incites illegal activities,
                  or is otherwise illegal, unethical, or harmful.
                </ListItem>
                <ListItem>
                  <strong>Promotional Communications:</strong> By using our
                  Service, you consent to receive promotional emails and updates
                  from us, including information about new features, offers, and
                  services. You may option out of these communications at any
                  time by following the unsubscribe instructions included in the
                  emails.
                </ListItem>
              </ul>
            </Section>

            {/* Intellectual Property Section */}
            <Section
              title="7. Intellectual Property"
              id="intellectual-property"
            >
              <p>
                <strong>7.1. {companyName} IP:</strong> All intellectual
                property rights, including but not limited to copyrights,
                patents, trademarks, trade secrets, software, design, text,
                graphics, logos, and any other proprietary rights related to the
                Service, are exclusively owned by {companyName} or its
                licensors. This includes all underlying code, algorithms, and
                models. You are granted a limited, non-exclusive,
                non-transferable, revocable license to access and use the
                Service solely for your internal business purposes as explicitly
                permitted by these Terms. This license does not grant you any
                rights to modify, adapt, sublicense, sell, reverse engineer,
                decompile, disassemble, or otherwise exploit the Service or its
                underlying intellectual property, nor to create derivative works
                from it.
              </p>
              <p>
                <strong>7.2. Feedback:</strong> We highly value your feedback,
                suggestions, comments, and ideas regarding the Service,
                including potential improvements or new features ("Feedback").
                If you choose to provide any such Feedback, you hereby grant{" "}
                {companyName} a perpetual, irrevocable, worldwide, royalty-free,
                fully paid, and sublicensable license to use, reproduce, modify,
                adapt, publish, translate, create derivative works from,
                distribute, publicly perform and display, and otherwise exploit
                such Feedback in any form, media, or technology, whether now
                known or hereafter developed, for any purpose, without any
                obligation or compensation to you.
              </p>
            </Section>

            {/* Third-Party Services Section */}
            <Section title="8. Third-Party Services" id="third-party">
              <p>
                <strong>8.1. Facebook:</strong> {companyName} is specifically
                designed to integrate seamlessly with Facebook's Graph API and
                Messenger Platform to provide its core functionalities. Your use
                of Facebook's services, including your Facebook account and
                pages, is entirely governed by Facebook's own Terms of Service
                and Privacy Policy. You are solely responsible for maintaining
                your Facebook account(s) in good standing and for ensuring your
                continuous compliance with all Facebook policies, guidelines,
                and community standards. {companyName} explicitly disclaims any
                responsibility for any actions taken by Facebook regarding your
                account or page, including but not limited to, account
                suspension, page restrictions, or content removal, due to your
                use of the Service or any other reason.
              </p>
              <p>
                <strong>8.2. OpenAI:</strong> {companyName} utilizes OpenAI's
                GPT-4 API (or other specified OpenAI models) as its primary
                artificial intelligence engine for functionalities such as
                natural language understanding, natural language generation, and
                sentiment analysis. Your use of these AI features within{" "}
                {companyName} is subject to OpenAI's API Usage Policies and
                other relevant terms and conditions. {companyName} is not
                responsible for the accuracy, completeness, appropriateness, or
                any potential biases of AI-generated content. You acknowledge
                that AI technologies are probabilistic and may occasionally
                produce unexpected or undesirable outputs. While we strive to
                configure our interactions with OpenAI's API to respect your
                data privacy, you understand that data sent to OpenAI for
                processing is ultimately governed by their policies.
              </p>
              <p>
                <strong>8.3. Firebase:</strong> {companyName} leverages Google
                Firebase for various essential backend services, including
                robust user authentication, real-time database storage
                (Firestore), and other critical cloud infrastructure components.
                Your data stored within Firebase is subject to Google Cloud's
                comprehensive terms of service, privacy policies, and their
                extensive security measures.
              </p>
              <p>
                <strong>8.4. Disclaimer:</strong> {companyName} is an
                independent SaaS product and is not affiliated with, endorsed
                by, sponsored by, or otherwise officially associated with
                Facebook, OpenAI, or Google Firebase. We explicitly disclaim any
                responsibility for any changes, outages, downtime, service
                interruptions, or policy modifications made by these third-party
                services that may impact the functionality, availability, or
                overall performance of {companyName}. Your ability to use our
                Service is contingent upon the continued availability and
                policies of these third-party platforms.
              </p>
            </Section>

            {/* Disclaimers and Limitation of Liability Section */}
            <Section
              title="9. Disclaimers and Limitation of Liability"
              id="disclaimers"
            >
              <p className="font-semibold text-red-600 dark:text-red-400 text-lg">
                9.1. "AS IS" BASIS: THE SERVICE IS PROVIDED ON AN "AS IS" AND
                "AS AVAILABLE" BASIS, WITHOUT ANY WARRANTIES OR CONDITIONS OF
                ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY. TO THE FULLEST
                EXTENT PERMISSIBLE PURSUANT TO APPLICABLE LAW, {companyName},
                ITS AFFILIATES, LICENSORS, AND SERVICE PROVIDERS EXPLICITLY
                DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING, BUT NOT
                LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
                PARTICULAR PURPOSE, NON-INFRINGEMENT, AND ANY WARRANTIES ARISING
                OUT OF COURSE OF DEALING OR USAGE OF TRADE.
              </p>
              <p className="mt-4">
                9.2. LIMITATION OF LIABILITY: TO THE MAXIMUM EXTENT PERMITTED BY
                APPLICABLE LAW, IN NO EVENT SHALL {companyName}, ITS AFFILIATES,
                DIRECTORS, EMPLOYEES, AGENTS, PARTNERS, OR LICENSORS BE LIABLE
                FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE,
                OR EXEMPLARY DAMAGES, INCLUDING BUT NOT LIMITED TO, DAMAGES FOR
                LOSS OF PROFITS, GOODWILL, USE, DATA, OR OTHER INTANGIBLE LOSSES
                (EVEN IF {companyName} HAS BEEN ADVISED OF THE POSSIBILITY OF
                SUCH DAMAGES), RESULTING FROM: (A) YOUR ACCESS TO OR USE OF OR
                INABILITY TO ACCESS OR USE THE SERVICE; (B) ANY CONDUCT OR
                CONTENT OF ANY THIRD PARTY ON THE SERVICE; (C) ANY CONTENT
                OBTAINED FROM THE SERVICE; (D) UNAUTHORIZED ACCESS, USE, OR
                ALTERATION OF YOUR TRANSMISSIONS OR CONTENT; OR (E) ANY OTHER
                MATTER RELATING TO THE SERVICE. THIS LIMITATION OF LIABILITY
                APPLIES WHETHER THE ALLEGED LIABILITY IS BASED ON WARRANTY,
                CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, OR ANY
                OTHER LEGAL THEORY, WHETHER OR NOT WE HAVE BEEN INFORMED OF THE
                POSSIBILITY OF SUCH DAMAGE, AND EVEN IF A REMEDY SET FORTH
                HEREIN IS FOUND TO HAVE FAILED OF ITS ESSENTIAL PURPOSE.
              </p>
            </Section>

            {/* Indemnification Section */}
            <Section title="10. Indemnification" id="indemnification">
              <p>
                You agree to indemnify, defend, and hold harmless {companyName},
                its parent companies, subsidiaries, affiliates, officers,
                directors, employees, agents, partners, and licensors from and
                against any and all claims, liabilities, damages, losses, costs,
                expenses, or fees (including reasonable attorneys' fees and
                court costs) arising from or in any way related to: (a) your
                access to or use of the Service; (b) your violation of these
                Terms; (c) your violation of any third-party rights, including,
                but not limited to, intellectual property rights, privacy
                rights, or publicity rights; (d) your breach of any applicable
                laws or regulations; or (e) any content you submit, post,
                transmit, or otherwise make available through the Service. This
                indemnification obligation will survive the termination of your
                account and these Terms.
              </p>
            </Section>

            {/* Termination Section */}
            <Section title="11. Termination" id="termination">
              <p>
                <strong>11.1. By You:</strong> You may terminate your account
                and discontinue your use of the Service at any time by
                contacting our dedicated support team through the provided
                contact information. Your termination will be effective at the
                end of your then-current billing cycle, and no refunds will be
                provided for any unused portion of a subscription period, unless
                otherwise explicitly stated in a separate refund policy or
                required by applicable law.
              </p>
              <p>
                <strong>11.2. By {companyName}:</strong> We reserve the right to
                suspend or terminate your access to the Service, or any portion
                thereof, at our sole discretion, without prior notice or
                liability, for any reason whatsoever. This includes, but is not
                limited to, if you breach these Terms, violate our Acceptable
                Use Policy, if your use of the Service is deemed to violate
                Facebook's Platform Policies, if we suspect fraudulent or
                illegal activity, or if we are required to do so by law. We may
                also terminate or suspend your account if we decide to
                discontinue the Service or any part thereof.
              </p>
              <p>
                <strong>11.3. Effect of Termination:</strong> Upon the
                termination of your account, your right to use the Service will
                immediately cease. All provisions of these Terms which by their
                nature should reasonably survive termination shall survive
                termination, including, without limitation, ownership
                provisions, warranty disclaimers, indemnity obligations, and
                limitations of liability. Any data associated with your account
                may be deleted after termination, in accordance with our data
                retention policy, so it is your responsibility to export any
                data you wish to retain prior to termination.
              </p>
            </Section>

            {/* Governing Law and Dispute Resolution Section */}
            <Section
              title="12. Governing Law and Dispute Resolution"
              id="governing-law"
            >
              <p>
                These Terms shall be governed by and construed in accordance
                with the laws of your Jurisdiction, without regard to its
                conflict of law principles. You agree that any legal action or
                proceeding arising under or in connection with these Terms shall
                be brought exclusively in the state or federal courts located in
                your City, and you hereby irrevocably consent to the personal
                jurisdiction and venue of such courts.
              </p>
              <p>
                <strong>12.1. Class Action Waiver:</strong> You agree that any
                disputes arising out of or relating to these Terms or the
                Service shall be resolved on an individual basis, and that you
                may not bring a claim as a plaintiff or a class member in a
                class, consolidated, or representative action. Class
                arbitrations, class actions, private attorney general actions,
                and consolidation with other arbitrations are not permitted.
              </p>
            </Section>

            {/* Changes to Terms Section */}
            <Section title="13. Changes to Terms" id="changes">
              <p>
                {companyName} reserves the right, at its sole discretion, to
                modify or replace these Terms at any time. We will provide
                reasonable prior notice of any material changes to these Terms
                by posting the updated Terms on our official website, through
                prominent in-Service notifications, or via email to the address
                associated with your account. The "Effective Date" at the top of
                these Terms will always indicate when the latest changes took
                effect. Your continued access or use of the Service after the
                effective date of any such changes constitutes your full and
                binding acceptance of the revised Terms. If you do not agree to
                the new Terms, you must immediately stop using the Service.
              </p>
            </Section>

            {/* General Provisions Section */}
            <Section title="14. General Provisions" id="general-provisions">
              <p>
                <strong>14.1. Force Majeure:</strong> {companyName} shall not be
                liable for any failure or delay in performing its obligations
                under these Terms where such failure or delay results from any
                cause beyond our reasonable control, including, without
                limitation, acts of God, war, terrorism, riots, embargoes, acts
                of civil or military authorities, fire, floods, accidents,
                network infrastructure failures, strikes, or shortages of
                transportation facilities, fuel, energy, labor, or materials.
              </p>
              <p>
                <strong>14.2. Severability:</strong> If any provision of these
                Terms is held to be invalid or unenforceable by a court, the
                remaining provisions of these Terms will remain in full force
                and effect.
              </p>
              <p>
                <strong>14.3. Entire Agreement:</strong> These Terms, together
                with any documents expressly referred to in them, constitute the
                entire agreement between you and {companyName} regarding your
                use of the Service and supersede all prior and contemporaneous
                understandings, agreements, representations, and warranties,
                both written and oral, regarding such subject matter.
              </p>
              <p>
                <strong>14.4. Non-Waiver:</strong> No waiver of any term or
                condition set forth in these Terms shall be deemed a further or
                continuing waiver of such term or condition or a waiver of any
                other term or condition, and any failure of {companyName} to
                assert a right or provision under these Terms shall not
                constitute a waiver of such right or provision.
              </p>
            </Section>

            {/* Contact Information Section */}
            <Section title="15. Contact Information" id="contact">
              <p>
                If you have any questions, concerns, require clarification, or
                wish to exercise any of your rights regarding these Terms and
                Conditions, please do not hesitate to contact us at:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:support@replymaster.ai"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    support@replymaster.ai
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                </ListItem>
                <ListItem>
                  <strong>Website:</strong>{" "}
                  <a
                    href="https://replymaster.ai/"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    https://replymaster.ai/
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                </ListItem>
              </ul>
            </Section>
          </main>
          {/* Footer */}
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
                GDPR Policy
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
