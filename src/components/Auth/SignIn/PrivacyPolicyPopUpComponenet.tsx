"use client";

import React from "react";
import {
  ChevronRightIcon,
  FileTextIcon,
  LockIcon, // Using LockIcon for privacy
  ExternalLinkIcon,
} from "lucide-react";

// Helper component for each section
const Section: React.FC<{
  title: string;
  children: React.ReactNode;
  id: string;
}> = ({ title, children, id }) => (
  <section
    id={id}
    className="mb-8 p-6 bg-white dark:bg-gray-800/90 rounded-xl shadow-md border-l-4 border-transparent hover:border-sky-500 group" // Adjusted styling for modal context
  >
    <h2 className="flex items-center text-xl sm:text-2xl font-bold text-sky-700 dark:text-sky-300 mb-4 pb-3 border-b-2 border-sky-200 dark:border-gray-700">
      <FileTextIcon className="w-7 h-7 mr-3 text-sky-500 dark:text-sky-400 flex-shrink-0" />
      {title}
    </h2>
    <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed prose prose-sky dark:prose-invert max-w-none">
      {children}
    </div>
  </section>
);

// Helper component for list items
const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start py-1">
    <ChevronRightIcon className="w-5 h-5 text-sky-600 dark:text-sky-400 mr-2 mt-1 flex-shrink-0" />
    <span className="flex-1">{children}</span>
  </li>
);

const PrivacyPolicyPopUpComponenet: React.FC = () => {
  const companyName = "Reply Master AI";
  const effectiveDate = "July 8, 2025";

  return (
    <>
      {/* Header Section (adapted for within modal) */}
      <header className="mb-6 text-center py-5 bg-gradient-to-tr gradient-bg-hero rounded-lg shadow-sm text-white relative overflow-hidden">
        <div
          className="absolute inset-0 pattern-dots opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        ></div>
        <div className="relative z-10 p-2">
          <LockIcon className="w-12 h-12 mx-auto mb-3 text-white/90" />
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1 drop-shadow-md">
            Privacy Policy
          </h1>
          <p className="text-white/90 text-sm sm:text-base">
            Last Updated: {effectiveDate}
          </p>
          <p className="mt-2 text-xs text-white/80 max-w-md mx-auto">
            Your privacy is critically important to us at Reply Master Al. This
            policy outlines how we collect, use, and protect your data.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="space-y-8">
        {/* Introduction Section */}
        <Section title="Introduction" id="introduction">
          <p>
            At Reply Master Al, we are profoundly committed to protecting your
            privacy and the confidentiality of your personal data. This Privacy
            Policy serves as a comprehensive explanation of how Reply Master Al
            ("we," "us," or "our") meticulously collects, diligently uses,
            judiciously discloses, and robustly protects your personal data when
            you engage with our Al-powered Facebook Page Manager SaaS platform
            ("Service"). Our aim is to be fully transparent about our data
            practices, empowering you with the knowledge to make informed
            decisions about your privacy. We collect Facebook Page content
            (comments, posts, messages) only to enable Page owners to manage and
            respond via our app. We don't share or sell this data.
          </p>
          <p className="mt-4">
            By accessing, subscribing to, or otherwise utilizing our Service,
            you explicitly acknowledge and agree to the collection and use of
            your information in strict accordance with the principles and
            practices outlined in this policy. We urge you to read this document
            carefully to understand our unwavering commitment to your privacy
            and how we handle your valuable information.
          </p>
        </Section>

        {/* Information We Collect Section */}
        <Section title="1. Information We Collect" id="information-collection">
          <p>
            To effectively provide, maintain, and continuously improve our
            Service, we collect various types of information. This collection is
            performed with a clear, legitimate purpose, always with your privacy
            and data security as our utmost priority. We only collect
            information that is directly relevant and necessary for the
            functionalities of Reply Master Al.
          </p>
          <p>
            <strong>1.1. Information You Provide Directly:</strong> This
            category encompasses personal data that you voluntarily and directly
            submit to us during your interactions with the Service. This
            information is essential for setting up your account, managing your
            subscription, and enabling core features.
          </p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-2">
            <li>
              <strong>Account Information:</strong> When you sign in for a Reply
              Master Al account, we require and collect essential identifying
              details, a valid and active email address via facebook. This
              information is fundamental for establishing and managing your
              unique user account, authenticating your access to the Service,
              and facilitating secure and direct communication between you and
              Reply Master Al regarding your service.
            </li>
            <li>
              <strong>Communication Data:</strong> When you initiate contact
              with our dedicated support team, send us inquiries, provide
              valuable feedback, report issues, or engage in any form of direct
              communication with us (via email), we collect the content of these
              communications. This includes the text of your emails and any
              other information or attachments you choose to share. This data is
              vital for us to understand your needs, provide accurate
              assistance, resolve your queries efficiently, and continuously
              improve our customer service and product offerings.
            </li>
          </ul>
          <p>
            <strong>1.2. Information Collected from Facebook (via API):</strong>{" "}
            When you securely connect your Facebook Page to Reply Master Al, you
            explicitly authorize us, through Facebook's official and secure
            Application Programming Interface (API), to access and process
            specific data related to your Facebook Page. This access is strictly
            governed by the permissions you grant during the connection process
            and is solely for the purpose of enabling and delivering our
            Service's core functionalities.
          </p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-2">
            <li>
              <strong>Page Information:</strong> We collect essential
              identifying information about your Facebook Page, including its
              unique Facebook Page ID, the official Page Name, and publicly
              available profile information associated with that page (e.g.,
              profile picture, category). This data allows us to correctly
              identify, link, and manage the appropriate Facebook Page(s) within
              our system, ensuring that our Al operates on your intended social
              media assets.
            </li>
            <li>
              <strong>Post Comments:</strong> We access the content of comments
              made on your Facebook Page posts. This includes the actual text of
              the comment, the timestamp of its creation, and, where available
              and permitted by Facebook's API and the commenter's privacy
              settings, the public profile information of the commenter (such as
              their displayed name and Facebook Page-Scoped User ID PSID). This
              granular data is absolutely essential for our Al to accurately
              understand the context of the comment, generate appropriate
              automated replies, and perform real-time sentiment analysis to
              detect negative feedback.
            </li>
            <li>
              <strong>Interaction Metadata:</strong> Beyond the content itself,
              we collect various metadata related to these interactions. This
              includes precise timestamps (indicating when a comment or message
              was posted or updated), and other contextual data relevant to the
              interaction on your page (post ID). This metadata helps us to
              understand the broader context and timing of interactions, leading
              to more accurate Al responses, robust analytics, and effective
              moderation.
            </li>
          </ul>
          <p>
            <strong>
              1.3. Automatically Collected Information (Usage Data):
            </strong>{" "}
            As you access, navigate, and interact with our Service, certain
            technical and usage-related information is automatically collected.
            This data is crucial for us to understand how the Service is being
            utilized, diagnose technical issues, optimize performance, and
            continuously improve the user experience. This collection occurs
            through standard web technologies like cookies and server logs.
          </p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-2">
            <li>
              <strong>Log Data:</strong> Our servers automatically record
              standard information that your browser sends whenever you visit
              our Service. This "Log Data" may include your Internet Protocol
              (IP) address, browser type and version, operating system, the
              referring URL (the website you came from before ours), the
              specific pages of our Service that you visit, the precise time and
              date of your visit, the amount of time spent on those pages, and
              other diagnostic data related to your connection and interaction.
              This data helps us analyze traffic patterns and troubleshoot
              problems.
            </li>
            <li>
              <strong>Service Interaction Data:</strong> We collect specific,
              anonymized, or pseudonymized data related to how you interact with
              the features and functionalities within Reply Master Al. This
              includes information about which features you access (e.g.,
              "Knowledge Base Editor opened," "Al Configuration updated"), the
              settings you configure (e.g., changes to response tone), the
              frequency and volume of Al responses generated, the outcomes of
              sentiment analysis (e.g., number of positive/negative comments
              detected over time), and how often notifications are triggered.
              This data is instrumental for monitoring the overall performance
              of our Al, identifying popular features, and understanding areas
              for optimization.
            </li>
          </ul>
        </Section>

        {/* How We Use Your Information Section */}
        <Section title="2. How We Use Your Information" id="use-of-data">
          <p>
            The information we collect, as detailed above, is utilized for
            specific, legitimate, and transparent purposes. All uses are
            directly aimed at delivering, enhancing, securing, and improving the
            Reply Master Al Service for your benefit.
          </p>
          <p>
            <strong>2.1. To Provide and Maintain the Service:</strong> The
            primary and most fundamental use of your information is to ensure
            the seamless operation and continuous delivery of Reply Master Al's
            core functionalities, which you subscribe to.
          </p>
          <p>
            <strong>2.2. To Improve and Personalize the Service:</strong> We are
            committed to continuously enhancing Reply Master Al, making it more
            efficient, accurate, and tailored to your evolving needs.
          </p>
          <p>
            <strong>2.3. For Communication:</strong> We use your contact
            information to communicate with you effectively and relevantly
            regarding the Service.
          </p>
          <p>
            <strong>2.4. For Analytics and Research:</strong> Data analysis and
            research are crucial components of our ongoing commitment to
            innovation and service excellence.
          </p>
          <p>
            <strong>2.5. For Security and Legal Compliance:</strong> Protecting
            the integrity and security of our Service, as well as ensuring
            compliance with all applicable legal and regulatory obligations, are
            paramount.
          </p>
        </Section>

        {/* How We Share Your Information Section */}
        <Section title="3. How We Share Your Information" id="sharing-data">
          <p>
            We are deeply committed to minimizing data sharing and maintaining
            the confidentiality of your personal information. However, we may
            share your information with carefully selected third parties under
            specific and limited circumstances, always ensuring that appropriate
            contractual and technical safeguards are in place to protect your
            data. We do not sell your personal data to third parties.
          </p>
          <p>
            <strong>3.1. With Service Providers:</strong> We engage trusted
            third-party companies and individuals to perform various essential
            functions that facilitate our Service. These "Service Providers"
            assist us in providing services on our behalf, executing specific
            Service-related tasks, or helping us analyze how our Service is
            used.
          </p>
          <p>
            <strong>3.2. For Legal Reasons:</strong> We may disclose your
            information if we believe, in good faith, that such action is
            genuinely necessary to: Comply with a legal obligation, such as
            responding to a valid subpoena, court order, or other lawful
            governmental request.
          </p>
          <p>
            <strong>3.3. Business Transfers:</strong> In the event that Reply
            Master Al is involved in a merger, acquisition, asset sale,
            financing, reorganization, dissolution, or any other transaction
            involving the transfer of all or a portion of our business, your
            personal data may be transferred as part of that transaction.
          </p>
        </Section>

        {/* Data Security Section */}
        <Section title="4. Data Security" id="security-data">
          <p>
            The security of your personal data is a paramount concern for us,
            and we take extensive measures to protect it. We implement and
            maintain reasonable and appropriate technical and organizational
            measures designed to protect your personal data from unauthorized
            access, use, alteration, disclosure, or destruction. These robust
            security measures are continuously reviewed and updated to adapt to
            evolving threats and best practices.
          </p>
          <p className="mt-4">
            However, it is critically important to acknowledge that no method of
            transmission over the Internet or method of electronic storage is
            100% secure. While we strive to use commercially acceptable means
            and best practices to protect your personal data, we cannot
            guarantee its absolute security. You also play a crucial role in
            protecting your data by maintaining the confidentiality of your
            data, and being vigilant against phishing attempts.
          </p>
        </Section>

        {/* Data Retention Section */}
        <Section title="5. Data Retention" id="retention-data">
          <p>
            We adhere to a strict data retention policy. We retain your personal
            data only for as long as is necessary to fulfill the specific
            purposes for which it was collected, as meticulously outlined in
            this Privacy Policy. This includes retaining data to: Provide the
            Service, Resolve Disputes, and for Legitimate Business Interests.
          </p>
          <p className="mt-4">
            When your personal data is no longer required for these legitimate
            purposes, we will securely delete it or anonymize it through
            appropriate technical means so that it can no longer be associated
            with you.
          </p>
        </Section>

        {/* Your Data Protection Rights Section */}
        <Section title="6. Your Data Protection Rights" id="gdpr-rights">
          <p>
            Depending on your geographical location and the applicable data
            protection laws (such as the General Data Protection Regulation
            (GDPR) in the European Union and the California Consumer Privacy Act
            (CCPA) in California), you may have specific and enforceable rights
            regarding your personal data. These rights are designed to give you
            greater control and transparency over how your information is
            handled:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              <strong>Right to Access:</strong> You have the right to request
              copies of the personal data we hold about you.
            </ListItem>
            <ListItem>
              <strong>Right to Rectification:</strong> You have the right to
              request that we correct any information you believe is inaccurate
              or incomplete.
            </ListItem>
            <ListItem>
              <strong>Right to Erasure (Right to be Forgotten):</strong> You
              have the right to request that we erase your personal data under
              certain conditions.
            </ListItem>
            <ListItem>
              <strong>Right to Restrict Processing:</strong> You have the right
              to request that we restrict the processing of your personal data
              under certain conditions.
            </ListItem>
            <ListItem>
              <strong>Right to Object to Processing:</strong> You have the right
              to object to our processing of your personal data under certain
              conditions.
            </ListItem>
            <ListItem>
              <strong>Right to Data Portability:</strong> You have the right to
              request that we transfer the data that we have collected to
              another organization, or directly to you, under certain technical
              conditions.
            </ListItem>
          </ul>
          <p className="mt-4">
            To exercise any of these rights, please contact us using the contact
            information provided in Section 10 of this Privacy Policy. Please
            note that we may need to verify your identity before fulfilling your
            request to ensure the security of your data.
          </p>
        </Section>

        {/* Third-Party Links Section */}
        <Section title="7. Third-Party Links" id="links-other-sites">
          <p>
            Our Service may, from time to time, contain links to other websites
            or online services that are not operated or controlled by us. If you
            click on a third party link, you will be directed away from our
            Service to that third party's site. We strongly advise you to review
            the Privacy Policy and Terms of Service of every external site you
            visit, as their data collection, usage, and disclosure practices may
            differ significantly from ours. We have absolutely no control over,
            and assume no responsibility for, the content, privacy policies, or
            practices of any third-party sites or services.
          </p>
        </Section>

        {/* Children's Privacy Section */}
        <Section title="8. Children's Privacy" id="children-privacy">
          <p>
            Our Service is strictly not intended for use by individuals under
            the age of 18. We do not knowingly or intentionally collect
            personally identifiable information from anyone under the age of 18.
            If you are a parent or legal guardian and you become aware that your
            child has provided us with personal data without your verifiable
            consent, please contact us immediately. If we become aware that we
            have collected personal data from children without verification of
            parental consent, we will take prompt and necessary steps to remove
            that information from our servers and records.
          </p>
        </Section>

        {/* Changes to This Privacy Policy Section */}
        <Section title="9. Changes to This Privacy Policy" id="changes-policy">
          <p>
            We reserve the right, at our sole discretion, to update or modify
            this Privacy Policy from time to time to reflect changes in our
            practices, legal requirements, or service offerings. We will notify
            you of any material changes by posting the new Privacy Policy on
            this dedicated page and prominently updating the "Effective Date" at
            the top of the policy. For significant changes, we may also provide
            more prominent notice.
          </p>
          <p className="mt-4">
            We strongly encourage you to review this Privacy Policy periodically
            for any updates or changes. Your continued access or use of the
            Service after any modifications constitutes your explicit acceptance
            of the revised Privacy Policy.
          </p>
        </Section>

        {/* Contact Us Section */}
        <Section title="10. Contact Us" id="contact">
          <p>
            If you have any questions, concerns, comments, or require further
            clarification regarding this Privacy Policy, or if you wish to
            exercise any of your data protection rights, please do not hesitate
            to contact us.
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              <strong>By email:</strong>{" "}
              <a
                href="mailto:support@replymaster.ai"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                support@replymaster.ai{" "}
                <ExternalLinkIcon className="w-4 h-4 ml-1.5" />
              </a>
            </ListItem>
            <ListItem>
              <strong>By visiting this page on our website:</strong>{" "}
              <a
                href="https://replymaster.ai/" // Replace with your actual contact page
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                https://replymaster.ai/{" "}
                <ExternalLinkIcon className="w-4 h-4 ml-1.5" />
              </a>
            </ListItem>
          </ul>
        </Section>
      </main>
    </>
  );
};

export default PrivacyPolicyPopUpComponenet;
