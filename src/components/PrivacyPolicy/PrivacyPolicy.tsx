// pages/privacy-policy.js
"use client";

import {
  ChevronRightIcon,
  FileTextIcon,
  LockIcon,
  ExternalLinkIcon,
} from "lucide-react"; // Using LockIcon for privacy
import { useEffect, useState } from "react";

// Helper component for each section (reused from terms page, minor adjustments if needed)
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
  const effectiveDate = "June 2, 2025"; // Assuming same effective date or update as needed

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

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-sky-900 dark:to-indigo-950 text-gray-800 dark:text-gray-200 font-inter p-4 sm:p-6 md:p-8 selection:bg-sky-300 selection:text-sky-900 dark:selection:bg-sky-700 dark:selection:text-white">
        <nav
          className={`min-h-[820px] hidden lg:block fixed top-1/5 left-8 w-99 p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-2xl shadow-2xl z-50 border border-gray-200 dark:border-gray-700/50 transition-all duration-500 ease-out ${
            isNavVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10"
          }`}
        >
          <h3 className="text-2xl font-semibold mb-6 text-sky-700 dark:text-sky-300 border-b pb-10 border-sky-200 dark:border-gray-700">
            Privacy Policy Sections
          </h3>
          <ul className="space-y-2.5">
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
          <header className="mb-16 text-center py-12 bg-gradient-to-tr gradient-bg-hero dark:from-emerald-700 dark:via-teal-800 dark:to-cyan-900 rounded-2xl shadow-2xl text-white relative overflow-hidden">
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

          <main className="space-y-16">
            <Section title="Introduction" id="introduction-privacy">
              {" "}
              {/* Custom ID to avoid conflict if on same page as T&C */}
              <p>
                At {companyName}, we are profoundly committed to protecting your
                privacy and the confidentiality of your personal data. This
                Privacy Policy serves as a comprehensive explanation of how{" "}
                {companyName} ("we," "us," or "our") meticulously collects,
                diligently uses, judiciously discloses, and robustly protects
                your personal data when you engage with our AI-powered Facebook
                Page Manager SaaS platform ("Service"). Our aim is to be fully
                transparent about our data practices, empowering you with the
                knowledge to make informed decisions about your privacy.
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
                    <strong>Account Information:</strong> When you register for
                    a {companyName} account, we require and collect essential
                    identifying details such as your full legal name, a valid
                    and active email address, and a secure password that you
                    create. This information is fundamental for establishing and
                    managing your unique user account, authenticating your
                    access to the Service, and facilitating secure and direct
                    communication between you and {companyName} regarding your
                    service.
                  </ListItem>
                  <ListItem>
                    <strong>Billing Information:</strong> If you choose to
                    subscribe to a paid plan, we facilitate the secure
                    collection of necessary billing details to process your
                    payments. This typically includes information such as your
                    credit card number, its expiration date, the card
                    verification value (CVV), your billing address, and other
                    payment-related data. It is of paramount importance to
                    emphasize that we do not directly store your full credit
                    card details on our servers. All payment processing is
                    exclusively and securely handled by reputable, PCI DSS
                    (Payment Card Industry Data Security Standard) compliant
                    third-party payment processors. These processors are
                    specialized in handling sensitive financial information,
                    ensuring your data is protected according to the highest
                    industry standards.
                  </ListItem>
                  <ListItem>
                    <strong>Communication Data:</strong> When you initiate
                    contact with our dedicated support team, send us inquiries,
                    provide valuable feedback, report issues, or engage in any
                    form of direct communication with us (e.g., via email,
                    in-app chat, or support tickets), we collect the content of
                    these communications. This includes the text of your emails,
                    chat transcripts, voice recordings (if applicable and with
                    your consent), and any other information or attachments you
                    choose to share. This data is vital for us to understand
                    your needs, provide accurate assistance, resolve your
                    queries efficiently, and continuously improve our customer
                    service and product offerings.
                  </ListItem>
                  <ListItem>
                    <strong>Knowledge Base Content:</strong> A pivotal and
                    unique feature of our Service allows you to upload, input,
                    and manage proprietary information within a dedicated
                    Knowledge Base Editor. This content, which may include
                    frequently asked questions (FAQs) specific to your business,
                    detailed product descriptions, comprehensive service
                    outlines, internal company policies, customer service
                    scripts, or other relevant business data, is exclusively
                    used to train your specific AI instance within {companyName}
                    . The purpose is to enable your AI to provide accurate,
                    consistent, and highly tailored responses on your behalf.
                    This data is considered "Your Content" and its handling,
                    licensing, and ownership are further elaborated upon in
                    Section 5 of our comprehensive Terms and Conditions.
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
                    Facebook Page(s) within our system, ensuring that our AI
                    operates on your intended social media assets.
                  </ListItem>
                  <ListItem>
                    <strong>Post Comments:</strong> We access the content of
                    comments made on your Facebook Page posts. This includes the
                    actual text of the comment, the timestamp of its creation,
                    and, where available and permitted by Facebook's API and the
                    commenter's privacy settings, the public profile information
                    of the commenter (such as their displayed name and Facebook
                    Page-Scoped User ID - PSID). This granular data is
                    absolutely essential for our AI to accurately understand the
                    context of the comment, generate appropriate automated
                    replies, and perform real-time sentiment analysis to detect
                    negative feedback.
                  </ListItem>
                  <ListItem>
                    <strong>Inbox Messages:</strong> We access the content of
                    direct messages sent to your Facebook Page inbox. Similar to
                    comments, this includes the full message text, any
                    attachments (though we may not store these directly, only
                    process their presence), and the sender's PSID. This enables
                    our AI to comprehend private inquiries and respond to them
                    directly, providing immediate customer support.
                  </ListItem>
                  <ListItem>
                    <strong>Interaction Metadata:</strong> Beyond the content
                    itself, we collect various metadata related to these
                    interactions. This includes precise timestamps (indicating
                    when a comment or message was posted or updated), engagement
                    metrics (such as the number of likes, reactions, and shares
                    on comments), and other contextual data relevant to the
                    interaction on your page (e.g., post ID, conversation ID).
                    This metadata helps us to understand the broader context and
                    timing of interactions, leading to more accurate AI
                    responses, robust analytics, and effective moderation.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="1.3. Automatically Collected Information (Usage Data)">
                <p>
                  As you access, navigate, and interact with our Service,
                  certain technical and usage-related information is
                  automatically collected. This data is crucial for us to
                  understand how the Service is being utilized, diagnose
                  technical issues, optimize performance, and continuously
                  improve the user experience. This collection occurs through
                  standard web technologies like cookies and server logs.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Log Data:</strong> Our servers automatically record
                    standard information that your browser sends whenever you
                    visit our Service. This "Log Data" may include your Internet
                    Protocol (IP) address (which can indicate your general
                    location), browser type and version, operating system, the
                    referring URL (the website you came from before ours), the
                    specific pages of our Service that you visit, the precise
                    time and date of your visit, the amount of time spent on
                    those pages, and other diagnostic data related to your
                    connection and interaction. This data helps us analyze
                    traffic patterns and troubleshoot problems.
                  </ListItem>
                  <ListItem>
                    <strong>Service Interaction Data:</strong> We collect
                    specific, anonymized, or pseudonymized data related to how
                    you interact with the features and functionalities within{" "}
                    {companyName}. This includes information about which
                    features you access (e.g., "Knowledge Base Editor opened,"
                    "AI Configuration updated"), the settings you configure
                    (e.g., changes to response tone), the frequency and volume
                    of AI responses generated, the outcomes of sentiment
                    analysis (e.g., number of positive/negative comments
                    detected over time), and how often notifications are
                    triggered. This data is instrumental for monitoring the
                    overall performance of our AI, identifying popular features,
                    and understanding areas for optimization.
                  </ListItem>
                  <ListItem>
                    <strong>Device Information:</strong> We may collect certain
                    information about the device you use to access our Service.
                    This can include the device type (e.g., desktop computer,
                    mobile phone, tablet), unique device identifiers, operating
                    system version, and mobile network information. This helps
                    us optimize the Service's display and functionality across a
                    wide range of devices, ensuring a consistent and
                    high-quality user experience regardless of the platform.
                  </ListItem>
                </ul>
              </SubSection>
            </Section>

            <Section title="2. How We Use Your Information" id="how-use-info">
              <p>
                The information we collect, as detailed above, is utilized for
                specific, legitimate, and transparent purposes. All uses are
                directly aimed at delivering, enhancing, securing, and improving
                the {companyName} Service for your benefit.
              </p>
              <SubSection title="2.1. To Provide and Maintain the Service">
                <p>
                  The primary and most fundamental use of your information is to
                  ensure the seamless operation and continuous delivery of{" "}
                  {companyName}'s core functionalities, which you subscribe to.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Operation and Delivery:</strong> Your data is
                    indispensable for powering the automated reply system,
                    enabling real-time sentiment detection on your Facebook Page
                    interactions, and sending timely notifications to your
                    designated administrators as configured by you. Without this
                    data, the Service cannot perform its intended functions.
                  </ListItem>
                  <ListItem>
                    <strong>Account Management and Support:</strong> Your
                    account information (name, email, password) is used to
                    securely manage your subscription, authenticate your access
                    to the dashboard, and provide you with responsive and
                    personalized customer support when you encounter issues,
                    have questions, or require assistance with the Service.
                  </ListItem>
                  <ListItem>
                    <strong>Subscription and Payments:</strong> Billing
                    information is securely processed by our third-party
                    partners to manage your chosen subscription plan, process
                    recurring payments accurately, and ensure uninterrupted
                    access to all paid features of {companyName}.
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
                    aggregated and anonymized usage data, we gain invaluable
                    insights into how users interact with the Service. This
                    helps us identify popular features, understand user
                    workflows, and pinpoint areas that may require improvement,
                    optimization, or simplification.
                  </ListItem>
                  <ListItem>
                    <strong>AI Enhancement:</strong> We analyze aggregated and
                    anonymized interaction logs and sentiment data to refine our
                    AI algorithms and models. This iterative process enhances
                    the accuracy, relevance, and naturalness of AI-generated
                    responses, and improves the effectiveness of our sentiment
                    detection capabilities over time. Your data, in an
                    anonymized form, contributes to making the AI smarter for
                    all users.
                  </ListItem>
                  <ListItem>
                    <strong>Feature Development:</strong> Insights derived from
                    comprehensive data analysis directly guide our research and
                    development efforts. This ensures that new features and
                    functionalities we develop align with actual user needs,
                    market demands, and emerging trends in social media
                    management.
                  </ListItem>
                  <ListItem>
                    <strong>Personalization:</strong> We may use your usage
                    data, configured settings, and preferences to personalize
                    your experience within the {companyName} dashboard. This can
                    involve tailoring displayed information, recommending
                    specific AI configurations, or suggesting features that are
                    most relevant to your usage patterns, thereby optimizing
                    your interaction with the Service.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="2.3. For Communication">
                <p>
                  We use your contact information to communicate with you
                  effectively and relevantly regarding the Service.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Service-Related Notifications:</strong> We send
                    essential and timely notifications directly related to the
                    Service's operation. This includes critical alerts for
                    detected negative feedback, important system updates,
                    changes to your subscription status, billing reminders, and
                    security advisories. These communications are vital for the
                    proper functioning of the Service and your account.
                  </ListItem>
                  <ListItem>
                    <strong>Inquiry and Support Responses:</strong> We use your
                    communication data to respond directly to your inquiries,
                    provide technical support, offer guidance on using the
                    Service, and address any concerns or issues you may raise.
                    Our goal is to provide prompt and helpful assistance.
                  </ListItem>
                  <ListItem>
                    <strong>Marketing and Promotional Communications:</strong>{" "}
                    With your explicit consent, where required by applicable
                    laws (e.g., GDPR), we may send you marketing and promotional
                    communications. These may include information about new
                    features, special offers, product updates, or other services
                    we believe may be of significant interest to you. You always
                    retain the full right to opt-out of receiving these
                    marketing communications at any time through your account
                    settings or by following the unsubscribe link in the emails.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="2.4. For Analytics and Research">
                <p>
                  Data analysis and research are crucial components of our
                  ongoing commitment to innovation and service excellence.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Trend Monitoring:</strong> We continuously monitor
                    and analyze overall trends, usage patterns, and activities
                    across our entire user base. This allows us to understand
                    the broader performance and adoption of our Service,
                    identify market shifts, and inform our strategic decisions.
                  </ListItem>
                  <ListItem>
                    <strong>Research and Development:</strong> We conduct
                    extensive internal research and development based on
                    aggregated and anonymized data. This research is aimed at
                    continuously improving our AI models, developing innovative
                    features, enhancing the efficiency of our algorithms, and
                    ultimately improving our overall service offerings. This
                    process does not involve identifying individual users.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="2.5. For Security and Legal Compliance">
                <p>
                  Protecting the integrity and security of our Service, as well
                  as ensuring compliance with all applicable legal and
                  regulatory obligations, are paramount.
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Security Incident Management:</strong> We actively
                    use collected data to detect, prevent, investigate, and
                    address technical issues, potential fraudulent activities,
                    security incidents (e.g., unauthorized access attempts), or
                    any other unauthorized or illegal activities that could
                    compromise the Service or user data.
                  </ListItem>
                  <ListItem>
                    <strong>Legal and Terms Enforcement:</strong> We process
                    information as necessary to comply with applicable legal
                    obligations (e.g., responding to lawful requests from law
                    enforcement or government agencies), enforce our Terms and
                    Conditions, and investigate potential violations of our
                    policies or any misuse of the Service. This ensures a safe
                    and compliant environment for all users.
                  </ListItem>
                </ul>
              </SubSection>
            </Section>

            <Section
              title="3. How We Share Your Information"
              id="how-share-info"
            >
              <p>
                We are deeply committed to minimizing data sharing and
                maintaining the confidentiality of your personal information.
                However, we may share your information with carefully selected
                third parties under specific and limited circumstances, always
                ensuring that appropriate contractual and technical safeguards
                are in place to protect your data. We do not sell your personal
                data to third parties.
              </p>
              <SubSection title="3.1. With Service Providers">
                <p>
                  We engage trusted third-party companies and individuals to
                  perform various essential functions that facilitate our
                  Service. These "Service Providers" assist us in providing
                  services on our behalf, executing specific Service-related
                  tasks, or helping us analyze how our Service is used. These
                  providers are contractually bound to protect your data and use
                  it only for the purposes for which they were engaged. These
                  include:
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    <strong>Cloud Hosting Providers:</strong> We utilize
                    leading, globally recognized cloud hosting providers (e.g.,
                    Google Cloud/Firebase) for secure data storage, robust
                    infrastructure, and reliable backend services that power{" "}
                    {companyName}. Your data stored on these platforms is
                    subject to their stringent security measures, industry
                    certifications (e.g., ISO 27001, SOC 2), and compliance
                    frameworks.
                  </ListItem>
                  <ListItem>
                    <strong>AI Model Providers:</strong> {companyName} relies on
                    advanced Artificial Intelligence models from third-party
                    providers, such as OpenAI (for their GPT-4 API), to process
                    text, understand context, and generate AI responses.{" "}
                    <strong>Important Note on OpenAI:</strong> We configure our
                    API calls to adhere strictly to OpenAI's default privacy
                    settings for API usage. This means that, generally, data
                    sent to OpenAI via their API for processing your specific
                    requests (e.g., generating a reply to a particular comment
                    or message) is not used by OpenAI to train their models,
                    unless you explicitly opt-in to such usage through a
                    separate, direct agreement with OpenAI or through a clearly
                    defined and consented-to feature within our Service. We
                    prioritize your privacy in our integration with these
                    providers and strive to ensure your data is used solely for
                    the purpose of fulfilling your requests within {companyName}
                    .
                  </ListItem>
                  <ListItem>
                    <strong>Payment Processors:</strong> For handling
                    subscription payments, we integrate with secure, PCI
                    DSS-compliant third-party payment processors. Your billing
                    details are processed directly by these specialized
                    entities, and as stated previously, we do not store your
                    full credit card information on our servers.
                  </ListItem>
                  <ListItem>
                    <strong>Notification Services:</strong> We utilize
                    third-party services to facilitate the reliable sending of
                    essential communications, such as email notifications for
                    negative feedback alerts, critical system updates, or other
                    important service-related messages.
                  </ListItem>
                  <ListItem>
                    <strong>Analytics Providers:</strong> We may use reputable
                    analytics services (e.g., Google Analytics) to monitor and
                    analyze Service usage trends, user behavior, and performance
                    metrics. These providers typically process aggregated or
                    anonymized data that does not directly identify you.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="3.2. With Your Consent">
                <p>
                  We will only share your personal information with third
                  parties when we have obtained your explicit and informed
                  consent to do so, or when you have directly instructed us to
                  share it. This principle ensures that you retain direct
                  control and autonomy over the sharing of your personal data.
                </p>
              </SubSection>
              <SubSection title="3.3. For Legal Reasons">
                <p>
                  We may disclose your information if we believe, in good faith,
                  that such action is genuinely necessary to:
                </p>
                <ul className="list-none space-y-3 mt-3 group">
                  <ListItem>
                    Comply with a legal obligation, such as responding to a
                    valid subpoena, court order, or other lawful governmental
                    request.
                  </ListItem>
                  <ListItem>
                    Protect and defend the rights, property, or safety of{" "}
                    {companyName}, our users, or the public.
                  </ListItem>
                  <ListItem>
                    Prevent or investigate possible wrongdoing, fraud, or
                    security incidents in connection with the Service.
                  </ListItem>
                  <ListItem>
                    Enforce our Terms and Conditions, including investigating
                    potential violations.
                  </ListItem>
                </ul>
              </SubSection>
              <SubSection title="3.4. Business Transfers">
                <p>
                  In the event that {companyName} is involved in a merger,
                  acquisition, asset sale, financing, reorganization,
                  dissolution, or any other transaction involving the transfer
                  of all or a portion of our business, your personal data may be
                  transferred as part of that transaction. In such a scenario,
                  we will provide you with prior notice via email or a prominent
                  announcement on our Service of any such change in ownership or
                  control of your personal data, and outline any choices you may
                  have regarding your information.
                </p>
              </SubSection>
              <SubSection title="3.5. Aggregated or De-identified Data">
                <p>
                  We may share aggregated or de-identified information with
                  third parties, such as researchers, business partners, or
                  advertisers. This data is processed in a way that it cannot
                  reasonably be used to identify you personally. It lacks direct
                  identifiers and has been stripped of sensitive information
                  through robust anonymization techniques. This type of data is
                  used for statistical analysis, market research, industry
                  benchmarking, and improving our services without compromising
                  individual privacy.
                </p>
              </SubSection>
            </Section>

            <Section title="4. Data Security" id="data-security">
              <p>
                The security of your personal data is a paramount concern for
                us, and we take extensive measures to protect it. We implement
                and maintain reasonable and appropriate technical and
                organizational measures designed to protect your personal data
                from unauthorized access, use, alteration, disclosure, or
                destruction. These robust security measures are continuously
                reviewed and updated to adapt to evolving threats and best
                practices. Key measures include:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  <strong>Secure Servers and Encryption:</strong> We utilize
                  highly secure servers and employ industry-standard encryption
                  protocols (e.g., SSL/TLS) for all data in transit, ensuring
                  that communication between your browser and our Service, and
                  between our internal systems, is protected from interception.
                  Where applicable and feasible, data is also encrypted at rest
                  within our cloud infrastructure, adding an additional layer of
                  protection against unauthorized access.
                </ListItem>
                <ListItem>
                  <strong>Access Controls and Authentication:</strong> We
                  implement strict access controls and robust authentication
                  mechanisms. Access to your personal data is limited only to
                  authorized employees, contractors, and agents who have a
                  legitimate business need to access it (e.g., for technical
                  support or system maintenance). Multi-factor authentication
                  (MFA) and strong, regularly updated password policies are
                  enforced for all internal access.
                </ListItem>
                <ListItem>
                  <strong>Regular Security Audits and Updates:</strong> Our
                  systems and applications undergo regular security audits,
                  vulnerability assessments, and penetration testing by
                  independent security experts. This proactive approach helps us
                  identify and address potential weaknesses before they can be
                  exploited. We continuously monitor for security threats and
                  promptly apply software and infrastructure updates to protect
                  against emerging vulnerabilities.
                </ListItem>
                <ListItem>
                  <strong>Leveraging Third-Party Security:</strong> We
                  strategically leverage the advanced security infrastructure,
                  features, and certifications provided by our trusted
                  third-party service providers (e.g., Firebase's comprehensive
                  security features, Google Cloud's robust data protection
                  mechanisms). These providers adhere to global security
                  standards and undergo independent audits.
                </ListItem>
              </ul>
              <p className="mt-4">
                However, it is critically important to acknowledge that no
                method of transmission over the Internet or method of electronic
                storage is 100% secure. While we strive to use commercially
                acceptable means and best practices to protect your personal
                data, we cannot guarantee its absolute security. You also play a
                crucial role in protecting your data by maintaining the
                confidentiality of your login credentials, using strong and
                unique passwords, and being vigilant against phishing attempts.
              </p>
            </Section>

            <Section title="5. Data Retention" id="data-retention">
              <p>
                We adhere to a strict data retention policy. We retain your
                personal data only for as long as is necessary to fulfill the
                specific purposes for which it was collected, as meticulously
                outlined in this Privacy Policy. This includes retaining data
                to:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  Provide the Service: Maintain your account and deliver all
                  subscribed functionalities.
                </ListItem>
                <ListItem>
                  Comply with Legal Obligations: Meet our legal, accounting,
                  tax, and audit requirements (e.g., financial transaction
                  records may be retained for legally mandated periods).
                </ListItem>
                <ListItem>
                  Resolve Disputes: Address any potential disputes or enforce
                  our agreements.
                </ListItem>
                <ListItem>
                  Legitimate Business Interests: For legitimate business
                  interests such as improving our services, fraud prevention,
                  and security, provided these interests do not override your
                  fundamental rights and freedoms.
                </ListItem>
              </ul>
              <p className="mt-4">
                The specific retention periods for different types of data
                depend on the context of its collection and the applicable legal
                requirements. For example:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  Account information is generally retained as long as your
                  account remains active.
                </ListItem>
                <ListItem>
                  Billing information is retained for periods required by
                  financial and tax laws.
                </ListItem>
                <ListItem>
                  Interaction data (comments, messages) and knowledge base
                  content are retained for the duration of your active
                  subscription to support service functionality (e.g., AI
                  responses, analytics, moderation queue).
                </ListItem>
              </ul>
              <p className="mt-4">
                When your personal data is no longer required for these
                legitimate purposes, we will securely delete it or anonymize it
                through appropriate technical means so that it can no longer be
                associated with you.
              </p>
            </Section>

            <Section
              title="6. Your Data Protection Rights"
              id="data-protection-rights"
            >
              <p>
                Depending on your geographical location and the applicable data
                protection laws (such as the General Data Protection Regulation
                (GDPR) in the European Union and the California Consumer Privacy
                Act (CCPA) in California), you may have specific and enforceable
                rights regarding your personal data. These rights are designed
                to give you greater control and transparency over how your
                information is handled:
              </p>
              <ul className="list-none space-y-3 mt-3 group">
                <ListItem>
                  <strong>Right to Access:</strong> You have the right to
                  request copies of the personal data we hold about you. This
                  allows you to verify the accuracy of your data and understand
                  the legality of our processing. We will provide this
                  information in a structured, commonly used, and
                  machine-readable format.
                </ListItem>
                <ListItem>
                  <strong>Right to Rectification:</strong> You have the right to
                  request that we correct any information you believe is
                  inaccurate or incomplete. If you identify any errors or
                  omissions in your personal data, we will take reasonable steps
                  to ensure your data is accurate and up-to-date without undue
                  delay.
                </ListItem>
                <ListItem>
                  <strong>Right to Erasure (Right to be Forgotten):</strong> You
                  have the right to request that we erase your personal data
                  under certain conditions, such as when the data is no longer
                  necessary for the purposes for which it was collected, or if
                  you withdraw your consent and there is no other legal basis
                  for processing.
                </ListItem>
                <ListItem>
                  <strong>Right to Restrict Processing:</strong> You have the
                  right to request that we restrict the processing of your
                  personal data under certain conditions, for example, if you
                  contest the accuracy of the data, or if you object to the
                  processing and we are verifying legitimate grounds.
                </ListItem>
                <ListItem>
                  <strong>Right to Object to Processing:</strong> You have the
                  right to object to our processing of your personal data under
                  certain conditions, particularly if the processing is based on
                  our legitimate interests or for direct marketing purposes. We
                  will cease processing your data unless we can demonstrate
                  compelling legitimate grounds for the processing that override
                  your interests, rights, and freedoms.
                </ListItem>
                <ListItem>
                  <strong>Right to Data Portability:</strong> You have the right
                  to request that we transfer the data that we have collected to
                  another organization, or directly to you, in a structured,
                  commonly used, and machine-readable format, under certain
                  technical conditions. This allows you to easily move your data
                  between services.
                </ListItem>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, please contact us using the
                contact information provided in Section 10 of this Privacy
                Policy. We are fully committed to responding to all legitimate
                requests within a reasonable timeframe, typically within 30
                days, as required by applicable regulations. Please note that we
                may need to verify your identity before fulfilling your request
                to ensure the security of your data.
              </p>
            </Section>

            <Section title="7. Third-Party Links" id="third-party-links">
              <p>
                Our Service may, from time to time, contain links to other
                websites or online services that are not operated or controlled
                by us. For example, links to Facebook's own policies, OpenAI's
                documentation, or external resources related to social media
                management. If you click on a third-party link, you will be
                directed away from our Service to that third party's site. We
                strongly advise you to review the Privacy Policy and Terms of
                Service of every external site you visit, as their data
                collection, usage, and disclosure practices may differ
                significantly from ours. We have absolutely no control over, and
                assume no responsibility for, the content, privacy policies, or
                practices of any third-party sites or services. Our inclusion of
                such links does not imply endorsement of the content or the
                privacy practices of those sites.
              </p>
            </Section>

            <Section title="8. Children's Privacy" id="childrens-privacy">
              <p>
                Our Service is strictly not intended for use by individuals
                under the age of 18. We do not knowingly or intentionally
                collect personally identifiable information from anyone under
                the age of 18. Our Service is designed for businesses and adult
                users who manage Facebook Pages. If you are a parent or legal
                guardian and you become aware that your child has provided us
                with personal data without your verifiable consent, please
                contact us immediately using the information provided in Section
                10. If we become aware that we have collected personal data from
                children without verification of parental consent, we will take
                prompt and necessary steps to remove that information from our
                servers and records.
              </p>
            </Section>

            <Section
              title="9. Changes to This Privacy Policy"
              id="changes-policy"
            >
              <p>
                We reserve the right, at our sole discretion, to update or
                modify this Privacy Policy from time to time to reflect changes
                in our practices, legal requirements, or service offerings. This
                is a dynamic document that evolves with our Service and legal
                landscape. We will notify you of any material changes by posting
                the new Privacy Policy on this dedicated page and prominently
                updating the "Effective Date" at the top of the policy. For
                significant changes that may directly impact your rights or how
                your data is handled, we may also provide more prominent notice
                (e.g., through email notifications to your registered account
                address or in-Service announcements). We strongly encourage you
                to review this Privacy Policy periodically for any updates or
                changes. Your continued access or use of the Service after any
                modifications constitutes your explicit acceptance of the
                revised Privacy Policy. If you do not agree to the new terms of
                the Privacy Policy, you must immediately cease using the
                Service.
              </p>
            </Section>

            <Section title="10. Contact Us" id="contact-us">
              <p>
                If you have any questions, concerns, comments, or require
                further clarification regarding this Privacy Policy, or if you
                wish to exercise any of your data protection rights as outlined
                in Section 6, please do not hesitate to contact us. Our team is
                dedicated to assisting you and addressing your privacy concerns
                promptly and effectively.
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:privacy@replymasterai.com"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    {" "}
                    privacy@replymasterai.com{" "}
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                </ListItem>
                <ListItem>
                  <strong>Website:</strong>{" "}
                  <a
                    href="https://www.replymaster.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    {" "}
                    www.replymaster.ai{" "}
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
                href="/terms"
                className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors duration-200 ease-in-out px-2 py-1 rounded-md hover:bg-sky-100 dark:hover:bg-gray-700"
              >
                Terms and Conditions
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
