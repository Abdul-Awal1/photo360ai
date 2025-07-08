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
  const effectiveDate = "June 2, 2025"; // Ensure this matches your policy's last update date

  return (
    <>
      {/* Header Section (adapted for within modal) */}
      <header className="mb-6 text-center py-5 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-lg shadow-sm text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/15 backdrop-blur-sm opacity-80"></div>
        <div className="relative z-10 p-2">
          <LockIcon className="w-12 h-12 mx-auto mb-3 text-white/90" />
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1 drop-shadow-md">
            Privacy Policy
          </h1>
          <p className="text-white/90 text-sm sm:text-base">
            Last Updated: {effectiveDate}
          </p>
          <p className="mt-2 text-xs text-white/80 max-w-md mx-auto">
            Your privacy is paramount. This policy details how we collect, use,
            and protect your information.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="space-y-8">
        {/* Introduction Section */}
        <Section title="1. Introduction" id="introduction">
          <p>
            Welcome to {companyName}! This Privacy Policy describes how{" "}
            {companyName} ("we", "us", or "our") collects, uses, and discloses
            information about you when you use our website, applications, and
            services (collectively, the "Services"). By using our Services, you
            agree to the collection and use of information in accordance with
            this policy. If you do not agree with the terms of this Privacy
            Policy, please do not access or use the Services.
          </p>
          <p className="mt-4">
            We are committed to protecting your privacy and ensuring the
            security of your personal information. This policy is designed to be
            transparent about our data practices and to help you understand your
            choices regarding your information.
          </p>
        </Section>

        {/* Information We Collect Section */}
        <Section title="2. Information We Collect" id="information-collection">
          <p>
            We collect various types of information for various purposes to
            provide and improve our Services to you.
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              <strong>Personal Data:</strong> While using our Services, we may
              ask you to provide us with certain personally identifiable
              information that can be used to contact or identify you ("Personal
              Data"). Personal Data may include, but is not limited to:
              <ul className="list-disc list-inside ml-4 mt-2 text-sm">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Phone number</li>
                <li>Usage Data</li>
              </ul>
            </ListItem>
            <ListItem>
              <strong>Usage Data:</strong> We may also collect information that
              your browser sends whenever you visit our Service or when you
              access the Service by or through a mobile device ("Usage Data").
              This Usage Data may include information such as your computer's
              Internet Protocol address (e.g., IP address), browser type,
              browser version, the pages of our Service that you visit, the time
              and date of your visit, the time spent on those pages, unique
              device identifiers and other diagnostic data.
            </ListItem>
            <ListItem>
              <strong>Facebook Page Data:</strong> When you connect your
              Facebook Page to our Services, we may collect data related to your
              Facebook Page, including but not limited to:
              <ul className="list-disc list-inside ml-4 mt-2 text-sm">
                <li>Page ID and name</li>
                <li>Publicly available content (posts, comments)</li>
                <li>Engagement metrics (likes, shares, comments)</li>
                <li>Messaging data for automated responses</li>
                <li>Audience insights</li>
              </ul>
              This data is collected and used solely for the purpose of
              providing and improving the AI-powered Facebook Page management
              features of our Service.
            </ListItem>
            <ListItem>
              <strong>Cookies and Tracking Technologies:</strong> We use cookies
              and similar tracking technologies to track the activity on our
              Service and hold certain information. Cookies are files with a
              small amount of data which may include an anonymous unique
              identifier.
            </ListItem>
          </ul>
        </Section>

        {/* Use of Data Section */}
        <Section title="3. Use of Data" id="use-of-data">
          <p>{companyName} uses the collected data for various purposes:</p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>To provide and maintain our Service</ListItem>
            <ListItem>To notify you about changes to our Service</ListItem>
            <ListItem>
              To allow you to participate in interactive features of our Service
              when you choose to do so
            </ListItem>
            <ListItem>To provide customer support</ListItem>
            <ListItem>
              To gather analysis or valuable information so that we can improve
              our Service
            </ListItem>
            <ListItem>To monitor the usage of our Service</ListItem>
            <ListItem>To detect, prevent and address technical issues</ListItem>
            <ListItem>
              To fulfill any other purpose for which you provide it
            </ListItem>
            <ListItem>
              To carry out our obligations and enforce our rights arising from
              any contracts entered into between you and us, including for
              billing and collection
            </ListItem>
            <ListItem>
              To provide you with news, special offers and general information
              about other goods, services and events which we offer that are
              similar to those that you have already purchased or enquired about
              unless you have opted not to receive such information
            </ListItem>
          </ul>
        </Section>

        {/* Legal Basis for Processing Personal Data (GDPR) Section */}
        <Section
          title="4. Legal Basis for Processing Personal Data (GDPR)"
          id="legal-basis"
        >
          <p>
            If you are from the European Economic Area (EEA), {companyName}'s
            legal basis for collecting and using the personal information
            described in this Privacy Policy depends on the Personal Data we
            collect and the specific context in which we collect it.
          </p>
          <p className="mt-4">
            {companyName} may process your Personal Data because:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>We need to perform a contract with you</ListItem>
            <ListItem>You have given us permission to do so</ListItem>
            <ListItem>
              The processing is in our legitimate interests and it's not
              overridden by your rights
            </ListItem>
            <ListItem>For payment processing purposes</ListItem>
            <ListItem>To comply with the law</ListItem>
          </ul>
        </Section>

        {/* Retention of Data Section */}
        <Section title="5. Retention of Data" id="retention-data">
          <p>
            {companyName} will retain your Personal Data only for as long as is
            necessary for the purposes set out in this Privacy Policy. We will
            retain and use your Personal Data to the extent necessary to comply
            with our legal obligations (for example, if we are required to
            retain your data to comply with applicable laws), resolve disputes,
            and enforce our legal agreements and policies.
          </p>
          <p className="mt-4">
            {companyName} will also retain Usage Data for internal analysis
            purposes. Usage Data is generally retained for a shorter period,
            except when this data is used to strengthen the security or to
            improve the functionality of our Service, or we are legally
            obligated to retain this data for longer periods.
          </p>
        </Section>

        {/* Transfer of Data Section */}
        <Section title="6. Transfer of Data" id="transfer-data">
          <p>
            Your information, including Personal Data, may be transferred to –
            and maintained on – computers located outside of your state,
            province, country or other governmental jurisdiction where the data
            protection laws may differ than those from your jurisdiction.
          </p>
          <p className="mt-4">
            If you are located outside [Your Country] and choose to provide
            information to us, please note that we transfer the data, including
            Personal Data, to [Your Country] and process it there.
          </p>
          <p className="mt-4">
            Your consent to this Privacy Policy followed by your submission of
            such information represents your agreement to that transfer.
          </p>
          <p className="mt-4">
            {companyName} will take all steps reasonably necessary to ensure
            that your data is treated securely and in accordance with this
            Privacy Policy and no transfer of your Personal Data will take place
            to an organization or a country unless there are adequate controls
            in place including the security of your data and other personal
            information.
          </p>
        </Section>

        {/* Disclosure of Data Section */}
        <Section title="7. Disclosure of Data" id="disclosure-data">
          <p>
            We may disclose personal information that we collect, or you
            provide:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              <strong>Business Transaction:</strong> If {companyName} is
              involved in a merger, acquisition or asset sale, your Personal
              Data may be transferred. We will provide notice before your
              Personal Data is transferred and becomes subject to a different
              Privacy Policy.
            </ListItem>
            <ListItem>
              <strong>Disclosure for Law Enforcement:</strong> Under certain
              circumstances, {companyName} may be required to disclose your
              Personal Data if required to do so by law or in response to valid
              requests by public authorities (e.g. a court or a government
              agency).
            </ListItem>
            <ListItem>
              <strong>Other cases:</strong> We may disclose your information
              also:
              <ul className="list-disc list-inside ml-4 mt-2 text-sm">
                <li>To our subsidiaries and affiliates.</li>
                <li>
                  To contractors, service providers, and other third parties we
                  use to support our business.
                </li>
                <li>To fulfill the purpose for which you provide it.</li>
                <li>
                  For the purpose of including your company’s logo on our
                  website.
                </li>
                <li>With your consent in any other cases.</li>
                <li>
                  If we believe disclosure is necessary or appropriate to
                  protect the rights, property, or safety of {companyName}, our
                  customers, or others.
                </li>
              </ul>
            </ListItem>
          </ul>
        </Section>

        {/* Security of Data Section */}
        <Section title="8. Security of Data" id="security-data">
          <p>
            The security of your data is important to us, but remember that no
            method of transmission over the Internet, or method of electronic
            storage is 100% secure. While we strive to use commercially
            acceptable means to protect your Personal Data, we cannot guarantee
            its absolute security.
          </p>
        </Section>

        {/* Your Data Protection Rights Under GDPR (if applicable) Section */}
        <Section
          title="9. Your Data Protection Rights Under GDPR (if applicable)"
          id="gdpr-rights"
        >
          <p>
            If you are a resident of the European Economic Area (EEA), you have
            certain data protection rights. {companyName} aims to take
            reasonable steps to allow you to correct, amend, delete, or limit
            the use of your Personal Data.
          </p>
          <p className="mt-4">
            If you wish to be informed what Personal Data we hold about you and
            if you want it to be removed from our systems, please contact us.
          </p>
          <p className="mt-4">
            In certain circumstances, you have the following data protection
            rights:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              The right to access, update or to delete the information we have
              on you.
            </ListItem>
            <ListItem>The right of rectification.</ListItem>
            <ListItem>The right to object.</ListItem>
            <ListItem>The right of restriction.</ListItem>
            <ListItem>The right to data portability.</ListItem>
            <ListItem>The right to withdraw consent.</ListItem>
          </ul>
        </Section>

        {/* Service Providers Section */}
        <Section title="10. Service Providers" id="service-providers">
          <p>
            We may employ third party companies and individuals to facilitate
            our Service ("Service Providers"), to provide the Service on our
            behalf, to perform Service-related services or to assist us in
            analyzing how our Service is used.
          </p>
          <p className="mt-4">
            These third parties have access to your Personal Data only to
            perform these tasks on our behalf and are obligated not to disclose
            or use it for any other purpose.
          </p>
        </Section>

        {/* Links to Other Sites Section */}
        <Section title="11. Links to Other Sites" id="links-other-sites">
          <p>
            Our Service may contain links to other sites that are not operated
            by us. If you click on a third party link, you will be directed to
            that third party's site. We strongly advise you to review the
            Privacy Policy of every site you visit.
          </p>
          <p className="mt-4">
            We have no control over and assume no responsibility for the
            content, privacy policies or practices of any third party sites or
            services.
          </p>
        </Section>

        {/* Children's Privacy Section */}
        <Section title="12. Children's Privacy" id="children-privacy">
          <p>
            Our Service does not address anyone under the age of 18
            ("Children").
          </p>
          <p className="mt-4">
            We do not knowingly collect personally identifiable information from
            anyone under the age of 18. If you are a parent or guardian and you
            are aware that your Children has provided us with Personal Data,
            please contact us. If we become aware that we have collected
            Personal Data from children without verification of parental
            consent, we take steps to remove that information from our servers.
          </p>
        </Section>

        {/* Changes to This Privacy Policy Section */}
        <Section title="13. Changes to This Privacy Policy" id="changes-policy">
          <p>
            We may update our Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page.
          </p>
          <p className="mt-4">
            We will let you know via email and/or a prominent notice on our
            Service, prior to the change becoming effective and update the
            "effective date" at the top of this Privacy Policy.
          </p>
          <p className="mt-4">
            You are advised to review this Privacy Policy periodically for any
            changes. Changes to this Privacy Policy are effective when they are
            posted on this page.
          </p>
        </Section>

        {/* Contact Us Section */}
        <Section title="14. Contact Us" id="contact">
          <p>
            If you have any questions about this Privacy Policy, please contact
            us:
          </p>
          <ul className="list-none space-y-3 mt-4 group">
            <ListItem>
              <strong>By email:</strong>{" "}
              <a
                href="mailto:privacy@replymasterai.com"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                privacy@replymasterai.com{" "}
                <ExternalLinkIcon className="w-4 h-4 ml-1.5" />
              </a>
            </ListItem>
            <ListItem>
              <strong>By visiting this page on our website:</strong>{" "}
              <a
                href="https://www.replymaster.ai/contact" // Replace with your actual contact page
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                www.replymaster.ai/contact{" "}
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
