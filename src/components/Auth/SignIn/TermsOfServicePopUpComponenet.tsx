// src/app/login/TermsOfServicePopUpComponenet.tsx
"use client";

import React from "react";
import {
  ChevronRightIcon,
  FileTextIcon,
  ShieldCheckIcon,
  ExternalLinkIcon,
} from "lucide-react";

// Helper component for each section to maintain consistent styling
const Section: React.FC<{
  title: string;
  children: React.ReactNode;
  id: string;
}> = ({ title, children, id }) => (
  <section
    id={id}
    className="mb-8 p-6 bg-white dark:bg-gray-800/90 rounded-xl shadow-md border-l-4 border-transparent hover:border-sky-500 group" // Adjusted padding/shadow for modal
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

// Helper component for list items with a chevron icon
const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start py-1">
    <ChevronRightIcon className="w-5 h-5 text-sky-600 dark:text-sky-400 mr-2 mt-1 flex-shrink-0" />
    <span className="flex-1">{children}</span>
  </li>
);

const TermsOfServicePopUpComponenet: React.FC = () => {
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
          <ShieldCheckIcon className="w-12 h-12 mx-auto mb-3 text-white/90" />
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1 drop-shadow-md">
            Terms and Conditions
          </h1>
          <p className="text-white/90 text-sm sm:text-base">
            Effective Date: {effectiveDate}
          </p>
          <p className="mt-2 text-xs text-white/80 max-w-md mx-auto">
            Welcome to {companyName}. Your use of our services is governed by
            these terms. Please read them thoroughly.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="space-y-8">
        {/* Introduction Section */}
        <Section title="Introduction" id="introduction">
          <p>
            Welcome to {companyName}! These Terms and Conditions ("Terms")
            govern your access to and use of the {companyName} SaaS platform
            ("Service"), an AI-powered Facebook Page Manager that automates
            replies to comments and inbox messages, detects negative feedback,
            and notifies administrators in real-time. By accessing or using our
            Service, you agree to be bound by these Terms. If you do not agree
            to these Terms, you may not use our Service. It is crucial that you
            read these Terms carefully as they constitute a legally binding
            agreement between you and {companyName}.
          </p>
        </Section>

        {/* Acceptance of Terms Section */}
        <Section title="1. Acceptance of Terms" id="acceptance">
          <p>
            <strong>1.1. Agreement:</strong> By creating an account, accessing,
            Browse, or otherwise using any part of the
            {companyName} Service, you explicitly confirm that you have
            thoroughly read, fully understood, and unequivocally agree to be
            bound by these Terms, including any and all future modifications,
            updates, or amendments that may be made from time to time. This
            agreement represents a legally binding contract that outlines your
            rights and obligations when interacting with our Service. Your
            continued use of the Service after any changes to these Terms are
            posted or communicated signifies your complete and unconditional
            acceptance of the new Terms.
          </p>
          <p>
            <strong>1.2. Eligibility:</strong> To be eligible to use the
            Service, you must be at least 18 years old and possess the full
            legal capacity to enter into a binding agreement. By using the
            Service, you represent and warrant that you meet this age
            requirement and have the legal authority to do so. If you are
            accessing or using the Service on behalf of a company, corporation,
            organization, government agency, or any other legal entity, you
            further represent and warrant that you have the full legal authority
            to bind that entity to these Terms. In such instances, the terms
            "you" and "your" as used throughout this document will refer to that
            entity, and you acknowledge that you are personally bound by these
            Terms even if acting on behalf of a third party.
          </p>
        </Section>

        {/* Description of Services Section */}
        <Section title="2. Description of Service" id="services">
          <p>
            {companyName} is a sophisticated and innovative
            Software-as-a-Service (SaaS) platform meticulously engineered to
            streamline, automate, and significantly enhance the management of
            Facebook Pages for businesses, brands, public figures, and
            individuals. Our Service strategically leverages cutting-edge
            artificial intelligence technologies to automate key aspects of
            social media interaction, thereby optimizing engagement and
            operational efficiency. Key functionalities provided by{" "}
            {companyName} include:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              <strong>2.1 Automated Replies:</strong> Our proprietary AI-powered
              engine is designed to intelligently generate and post relevant,
              context-aware, and human-like responses directly to comments on
              your designated Facebook Page posts. Concurrently, it efficiently
              handles incoming direct messages within your Facebook Page inbox,
              providing instant, accurate, and appropriate replies to a wide
              range of user inquiries.
            </ListItem>
            <ListItem>
              <strong>2.2 Negative Feedback Detection:</strong> The Service
              incorporates advanced real-time sentiment analysis technology.
              This system continuously monitors all incoming comments and
              messages on your connected Facebook Pages for negative tones,
              critical language, expressions of dissatisfaction, or potentially
              damaging content.
            </ListItem>
            <ListItem>
              <strong>2.3 Real-time Notifications:</strong> Upon the immediate
              detection of negative feedback, the Service sends instant,
              real-time alerts to designated page administrators.
            </ListItem>
            <ListItem>
              <strong>2.4 Knowledge Base Integration:</strong> Users are
              empowered with the ability to upload, input, and "train" the AI
              with a custom, proprietary knowledge base. This deep integration
              enables the AI to provide highly accurate, consistent, and
              on-brand answers to a broad spectrum of user queries.
            </ListItem>
            <ListItem>
              <strong>2.5 Analytics Dashboard:</strong> The Service provides a
              comprehensive and intuitive analytics dashboard, offering an
              insightful overview of your AI's performance, key engagement
              metrics, and other relevant operational data.
            </ListItem>
            <ListItem>
              <strong>2.6 Page Management Interface:</strong> {companyName}{" "}
              includes a user-friendly and intuitive interface that facilitates
              the secure connection, efficient management, and straightforward
              disconnection of multiple Facebook Pages.
            </ListItem>
            <ListItem>
              <strong>2.7 AI Configuration:</strong> The platform offers robust
              and granular customization options for tailoring the AI's behavior
              to precisely match your brand's unique voice and operational
              needs.
            </ListItem>
            <ListItem>
              <strong>
                2.8 AI Response Handling for Diverse Content Types:
              </strong>{" "}
              {companyName} is designed to adapt to a wide array of content and
              page types. Your responsibility for content generated on your
              behalf and compliance with platform policies remains paramount.
              <ul className="list-none space-y-2 mt-2 pl-4">
                <ListItem>
                  <strong>2.8.1 Handling Political Comments:</strong> For
                  political pages, the AI responds based on your provided
                  knowledge base and configurations. {companyName} does not
                  endorse any political stance. You are solely responsible for
                  ensuring AI-generated responses comply with all applicable
                  laws and Facebook's standards.
                </ListItem>
                <ListItem>
                  <strong>2.8.2 Handling Critical Page Comments:</strong> The
                  "Negative Feedback Detection" can be configured to respond in
                  a pre-defined manner, such as acknowledging feedback or
                  escalating for human review.
                </ListItem>
                <ListItem>
                  <strong>
                    2.8.3 Handling Adult Page or Content Comments:
                  </strong>{" "}
                  {companyName} adheres to Facebook's policies prohibiting
                  certain adult content. The AI is not designed to generate or
                  promote inappropriate adult content. You are solely
                  responsible for compliance with all policies and laws. Using
                  the service for violative content may lead to account
                  termination.
                </ListItem>
              </ul>
            </ListItem>
          </ul>
        </Section>

        {/* User Accounts Section */}
        <Section title="3. User Accounts and Access" id="user-accounts">
          <p>
            <strong>3.1. Account Creation:</strong> To use the Service, you are
            required to sign in and log in via Facebook. You agree to provide
            accurate, current, and complete information and to maintain it.
            Failure to do so may result in suspension or termination of your
            account.
          </p>
          <p>
            <strong>3.2. Account Security:</strong> You are solely responsible
            for maintaining the confidentiality of your account credentials and
            for all activities that occur under your account. You must notify{" "}
            {companyName} immediately of any unauthorized use or security
            breach. {companyName} is not liable for any loss or damage from your
            failure to comply.
          </p>
          <p>
            <strong>3.3. Access Tokens:</strong> Connecting your Facebook Page
            requires granting specific permissions and providing Facebook Page
            Access Tokens. These tokens allow the service to interact with your
            page. You are responsible for the security of these tokens and must
            revoke any compromised tokens through your Facebook settings.
          </p>
        </Section>

        {/* Subscription, Fees, and Payment Section */}
        <Section title="4. Subscription, Fees, and Payment" id="subscription">
          <p>
            <strong>Free Trial:</strong> Should you choose to opt for a free
            trial, you will be granted temporary, limited access to a subset of
            the Service's features for a specified duration. At the conclusion
            of the trial period, your access may be terminated or converted to a
            paid subscription if you have chosen to subscribe and provided
            payment information.
          </p>
        </Section>

        {/* Your Content and Data Section */}
        <Section title="5. Your Content and Data" id="content-data">
          <p>
            <strong>5.1. Your Content:</strong> You retain all ownership rights
            to the content and data you provide through the Service, including
            Facebook comments, messages, and knowledge base information ("Your
            Content").
          </p>
          <p>
            <strong>5.2. License to Reply Master AI:</strong> You grant{" "}
            {companyName} a worldwide, non-exclusive, royalty-free,
            transferable, and sublicensable license to use, reproduce, and
            display Your Content solely to operate and improve the Service. This
            license terminates when your account is terminated, except for
            anonymized or aggregated data.
          </p>
          <p>
            <strong>5.3. AI Training:</strong> {companyName} does not use Your
            Content to train our underlying AI models unless explicitly agreed
            upon. Data sent to third-party AI providers like OpenAI is subject
            to their data usage policies. We configure API calls to adhere to
            their default privacy settings.
          </p>
          <p>
            <strong>5.4. Data Accuracy:</strong> You are solely responsible for
            the accuracy, quality, and legality of all Your Content.{" "}
            {companyName} is not responsible for any errors or damages arising
            from inaccurate data provided by you.
          </p>
        </Section>

        {/* Acceptable Use Policy Section */}
        <Section title="6. Acceptable Use Policy" id="acceptable-use">
          <p>
            Your use of the Service must adhere to this Acceptable Use Policy.
            Violation may result in immediate suspension or termination of your
            account without refund. You agree not to use the Service to:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              Violate any applicable local, state, national, or international
              laws or regulations.
            </ListItem>
            <ListItem>
              Engage in harmful, fraudulent, deceptive, threatening, abusive, or
              otherwise objectionable conduct.
            </ListItem>
            <ListItem>
              Transmit any unsolicited or unauthorized advertising, junk mail,
              or spam.
            </ListItem>
            <ListItem>
              Impersonate any person or entity or misrepresent your affiliation.
            </ListItem>
            <ListItem>
              Interfere with the integrity or performance of the Service or
              attempt to discover its source code.
            </ListItem>
            <ListItem>
              Attempt to gain unauthorized access to the Service or its related
              systems.
            </ListItem>
            <ListItem>
              Violate any of Facebook's Platform Policies, Terms of Service, or
              Community Standards. You are solely responsible for ensuring your
              use of the Service complies with all Facebook policies.
            </ListItem>
            <ListItem>
              Generate or promote hateful, discriminatory, violent, or illegal
              content.
            </ListItem>
          </ul>
        </Section>

        {/* Intellectual Property Rights Section */}
        <Section title="7. Intellectual Property" id="intellectual-property">
          <p>
            <strong>7.1. Reply Master AI IP:</strong> All intellectual property
            rights related to the Service are exclusively owned by {companyName}{" "}
            or its licensors. You are granted a limited, non-exclusive,
            non-transferable, revocable license to use the Service for your
            internal business purposes as permitted by these Terms.
          </p>
          <p>
            <strong>7.2. Feedback:</strong> If you provide feedback or
            suggestions, you grant {companyName} a perpetual, irrevocable,
            worldwide, royalty-free license to use and exploit such feedback for
            any purpose without compensation to you.
          </p>
        </Section>

        {/* Third-Party Services Section */}
        <Section
          title="8. Third-Party Services (Facebook, OpenAI, Firebase)"
          id="third-party"
        >
          <p>
            <strong>8.1. Facebook:</strong> The service integrates with
            Facebook's API. Your use of Facebook is governed by its own terms
            and policies. You are responsible for complying with all Facebook
            policies, and {companyName} disclaims responsibility for any actions
            taken by Facebook against your account.
          </p>
          <p>
            <strong>8.2. OpenAI:</strong> The service uses OpenAI's GPT-4 API
            for AI functionalities. Your use of these features is subject to
            OpenAI's policies. {companyName} is not responsible for the accuracy
            or appropriateness of AI-generated content. Data sent to OpenAI is
            governed by their policies.
          </p>
          <p>
            <strong>8.3. Firebase:</strong> The service uses Google Firebase for
            backend services like authentication and database storage. Your data
            stored in Firebase is subject to Google Cloud's terms and policies.
          </p>
          <p>
            <strong>8.4. Disclaimer:</strong> {companyName} is an independent
            product and is not affiliated with, endorsed by, or sponsored by
            Facebook, OpenAI, or Google Firebase. We disclaim responsibility for
            any service interruptions or policy changes made by these
            third-party services.
          </p>
        </Section>

        {/* Disclaimers of Warranties Section */}
        <Section
          title="9. Disclaimers and Limitation of Liability"
          id="disclaimers"
        >
          <p className="font-semibold text-red-600 dark:text-red-400 text-base">
            9.1. "AS IS" BASIS: THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS
            AVAILABLE" BASIS, without any warranties of any kind, whether
            express, implied, or statutory. To the fullest extent permissible,{" "}
            {companyName} disclaims all warranties, including implied warranties
            of merchantability, fitness for a particular purpose, and
            non-infringement.
          </p>
          <p className="mt-4 font-semibold text-base">
            9.2. LIMITATION OF LIABILITY: TO THE MAXIMUM EXTENT PERMITTED BY
            APPLICABLE LAW, IN NO EVENT SHALL
            {companyName}, its affiliates, directors, employees, or licensors be
            liable for any indirect, incidental, special, consequential, or
            exemplary damages, including damages for loss of profits, goodwill,
            or data, resulting from: (a) your access to or use of or inability
            to access or use the Service; (b) any conduct or content of any
            third party on the Service; (c) any content obtained from the
            Service; (d) unauthorized access, use, or alteration of your
            transmissions or content; or (e) any other matter relating to the
            Service. This limitation applies whether the alleged liability is
            based on warranty, contract, tort, or any other legal theory.
          </p>
        </Section>

        {/* Indemnification Section */}
        <Section title="10. Indemnification" id="indemnification">
          <p>
            You agree to indemnify, defend, and hold harmless {companyName}, its
            affiliates, officers, directors, and employees from and against any
            and all claims, liabilities, damages, and costs (including
            reasonable attorneys' fees) arising from or related to: (a) your
            access to or use of the Service; (b) your violation of these Terms;
            (c) your violation of any third-party rights, including intellectual
            property or privacy rights; (d) your breach of any applicable laws
            or regulations; or (e) any content you make available through the
            Service. This obligation will survive the termination of your
            account.
          </p>
        </Section>

        {/* Termination Section */}
        <Section title="11. Termination" id="termination">
          <p>
            <strong>11.1. By You:</strong> You may terminate your account at any
            time by contacting support. Termination will be effective at the end
            of your current billing cycle, and no refunds will be provided for
            unused subscription periods.
          </p>
          <p>
            <strong>11.2. By Reply Master AI:</strong> We reserve the right to
            suspend or terminate your access to the Service at our sole
            discretion, without prior notice, for any reason, including a breach
            of these Terms or violation of Facebook's policies. We may also
            terminate your account if we discontinue the Service.
          </p>
          <p>
            <strong>11.3. Effect of Termination:</strong> Upon termination, your
            right to use the Service will cease immediately. Provisions that by
            their nature should survive termination shall survive, including
            ownership provisions, warranty disclaimers, indemnity, and
            limitations of liability. Your data may be deleted after
            termination.
          </p>
        </Section>

        {/* Governing Law and Dispute Resolution Section */}
        <Section
          title="12. Governing Law and Dispute Resolution"
          id="governing-law"
        >
          <p>
            These Terms shall be governed by the laws of your Jurisdiction,
            without regard to its conflict of law principles. Any legal action
            shall be brought exclusively in the courts located in your City, and
            you consent to the jurisdiction of such courts.
          </p>
          <p className="mt-4">
            <strong>12.1. Class Action Waiver:</strong> You agree that any
            disputes will be resolved on an individual basis. You may not bring
            a claim as a plaintiff or a class member in a class, consolidated,
            or representative action. Class arbitrations and class actions are
            not permitted.
          </p>
        </Section>

        {/* Changes to Terms Section */}
        <Section title="13. Changes to Terms" id="changes">
          <p>
            {companyName} reserves the right, at its sole discretion, to modify
            or replace these Terms at any time. We will provide reasonable
            notice of material changes by posting the updated Terms on our
            website, through in-Service notifications, or via email. The
            "Effective Date" at the top will indicate the latest changes.
          </p>
          <p className="mt-4">
            Your continued access or use of the Service after the effective date
            of any changes constitutes your binding acceptance of the revised
            Terms. If you do not agree to the new Terms, you must stop using the
            Service.
          </p>
        </Section>

        {/* General Provisions Section */}
        <Section title="14. General Provisions" id="general">
          <p>
            <strong>14.1. Force Majeure:</strong> {companyName} shall not be
            liable for any failure or delay in performance resulting from causes
            beyond our reasonable control, such as acts of God, war, terrorism,
            or network infrastructure failures.
          </p>
          <p>
            <strong>14.2. Severability:</strong> If any provision of these Terms
            is held to be invalid or unenforceable, the remaining provisions
            will remain in full force and effect.
          </p>
          <p>
            <strong>14.3. Entire Agreement:</strong> These Terms constitute the
            entire agreement between you and {companyName} regarding the Service
            and supersede all prior agreements.
          </p>
          <p>
            <strong>14.4. Non-Waiver:</strong> The failure of {companyName} to
            assert any right or provision under these Terms shall not constitute
            a waiver of such right or provision.
          </p>
        </Section>

        {/* Contact Information Section */}
        <Section title="15. Contact Information" id="contact">
          <p>
            If you have any questions, concerns, or require clarification
            regarding these Terms and Conditions, please contact us at:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:support@replymaster.ai"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                support@replymaster.ai{" "}
                <ExternalLinkIcon className="w-4 h-4 ml-1.5" />
              </a>
            </ListItem>
            <ListItem>
              <strong>Website:</strong>{" "}
              <a
                href="https://replymaster.ai/"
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

export default TermsOfServicePopUpComponenet;
