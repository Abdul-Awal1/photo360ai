// pages/terms-and-conditions.js
"use client";

import React from "react";

import {
  ChevronRightIcon,
  FileTextIcon,
  ShieldCheckIcon,
  ExternalLinkIcon,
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

export default function TermsAndConditionsPage() {
  const companyName = "Reply Master AI";
  const effectiveDate = "June 2, 2025";

  const navItems = [
    { id: "introduction", title: "1. Introduction" },
    { id: "acceptance", title: "2. Acceptance of Terms" },
    { id: "services", title: "3. Description of Services" },
    { id: "user-accounts", title: "4. User Accounts" },
    { id: "user-conduct", title: "5. User Conduct" },
    { id: "intellectual-property", title: "6. Intellectual Property" },
    { id: "termination", title: "7. Termination" },
    { id: "disclaimers", title: "8. Disclaimers" },
    { id: "limitation-liability", title: "9. Limitation of Liability" },
    { id: "indemnification", title: "10. Indemnification" },
    { id: "governing-law", title: "11. Governing Law" },
    { id: "changes", title: "12. Changes to Terms" },
    { id: "contact", title: "13. Contact Information" },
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
      // Adjusted IntersectionObserver options:
      // rootMargin: "0px 0px -80% 0px" makes the "active" zone the top 20% of the viewport.
      // threshold: 0.01 means the callback triggers if even a small part of the section enters this zone.
      // This should make the highlighting more sensitive to sections appearing at the top of the screen.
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
  }, [navItems]); // navItems is stable, so this effect runs once on mount and cleans up on unmount.

  return (
    <>
      {/* Main container */}
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-sky-900 dark:to-indigo-950 text-gray-800 dark:text-gray-200 font-inter p-4 sm:p-6 md:p-8 selection:bg-sky-300 selection:text-sky-900 dark:selection:bg-sky-700 dark:selection:text-white">
        {/* Floating Navigation for Larger Screens */}
        <nav
          className={`hidden lg:block fixed top-1/5 left-8 w-99 p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-2xl shadow-2xl z-50 border border-gray-200 dark:border-gray-700/50 transition-all duration-500 ease-out ${
            isNavVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10"
          }`}
        >
          <h3 className="text-2xl font-semibold mb-6 text-sky-700 dark:text-sky-300 border-b pb-12 border-sky-200 dark:border-gray-700">
            Table of Contents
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
          {" "}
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
            <Section title="1. Introduction" id="introduction">
              <p>
                Welcome to {companyName}! These Terms and Conditions ("Terms",
                "Terms and Conditions") govern your use of our website,
                applications, and services (collectively, the "Services")
                provided by {companyName} ("us", "we", or "our"). By accessing
                or using our Services, you acknowledge that you have read,
                understood, and agree to be bound by these Terms. If you
                disagree with any part of the terms, then you may not access the
                Service.
              </p>
              <p>
                Our Services are designed to provide [briefly reiterate main
                service, e.g., "AI-powered Facebook Page management tools,
                automated content generation, and insightful analytics"]. These
                Terms apply to all visitors, users, and others who wish to
                access or use the Service. Additional terms or service-specific
                guidelines may apply and will be considered part of these Terms.
                We encourage you to review them carefully.
              </p>
            </Section>

            {/* Acceptance of Terms Section */}
            <Section title="2. Acceptance of Terms" id="acceptance">
              <p>
                By creating an account or by accessing or using any part of our
                Services, you explicitly represent that you have read,
                understood and unconditionally agree to be legally bound by
                these Terms and Conditions, including any future modifications
                which {companyName} may make in its sole discretion. Your
                continued use of the Services after any such changes shall
                constitute your consent to such changes.
              </p>
              <p>
                You affirm that you are either more than 18 years of age, or an
                emancipated minor or possess legal parental or guardian consent,
                and are fully able and competent to enter into the terms,
                conditions, obligations, affirmations, representations, and
                warranties set forth in these Terms, and to abide by and comply
                with these Terms. If you are using the Services on behalf of an
                entity, organization or company, you represent and warrant that
                you have the authority to bind that organization to these Terms
                and you agree to be bound by these Terms on behalf of that
                organization.
              </p>
            </Section>

            {/* Description of Services Section */}
            <Section title="3. Description of Services" id="services">
              <p>
                {companyName} provides a suite of services including, but not
                limited to, [describe your services more specifically, e.g.,
                "automated comment moderation, AI-driven response generation,
                content scheduling, and performance analytics for social media
                platforms"] (the "Services"). We reserve the unequivocal right
                to modify, suspend or discontinue any aspect or feature of the
                Services at any time, with or without prior notice, for any
                reason or no reason. This includes adding new features, removing
                existing ones or changing access levels. You agree that{" "}
                {companyName} shall not be liable to you or to any third party
                for any modification, suspension or discontinuance of the
                Services or any part thereof.
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                {" "}
                {/* Added group for ListItem hover effect */}
                <ListItem>
                  <strong>AI-Powered Moderation:</strong> Automated analysis and
                  filtering of comments based on user-defined criteria,
                  sentiment analysis and keyword detection.
                </ListItem>
                <ListItem>
                  <strong>Intelligent Response Generation:</strong> Generation
                  of contextually relevant replies using advanced AI models,
                  customizable by tone, style and predefined templates.
                </ListItem>
                <ListItem>
                  <strong>Content Scheduling & Analytics:</strong> Tools for
                  planning and scheduling posts, along with a comprehensive
                  dashboard providing insights into page engagement and AI
                  performance metrics.
                </ListItem>
                <ListItem>
                  <strong>Integration Capabilities:</strong> [Mention any key
                  integrations if applicable, e.g., "Seamless integration with
                  popular CRM and marketing automation platforms."]
                </ListItem>
              </ul>
            </Section>

            {/* User Accounts Section */}
            <Section title="4. User Accounts" id="user-accounts">
              <p>
                To access and utilize certain premium features of our Services,
                you may be required to register for and maintain an active
                personal user account ("Account"). When creating an Account, you
                covenant to:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  Provide true, accurate, current and complete information about
                  yourself as prompted by the Service's registration form (the
                  "Registration Data").
                </ListItem>
                <ListItem>
                  Maintain and promptly update the Registration Data to keep it
                  true, accurate, current and complete. Failure to do so may
                  result in suspension or termination of your Account.
                </ListItem>
                <ListItem>
                  Assume full responsibility for maintaining the confidentiality
                  of your Account password and for restricting access to your
                  computer and/or Account. You are encouraged to use strong,
                  unique passwords.
                </ListItem>
                <ListItem>
                  Accept full responsibility for all activities that occur under
                  your Account or password, whether or not authorized by you.
                  This includes any content posted or actions taken through your
                  Account.
                </ListItem>
                <ListItem>
                  Notify {companyName} immediately at [Your Security/Support
                  Email] of any unauthorized use of your Account or password or
                  any other breach of security.
                </ListItem>
              </ul>
              <p className="mt-5">
                {companyName} reserves the right to refuse registration of, or
                cancel, an Account in its sole discretion. We will not be liable
                for any loss or damage arising from your failure to comply with
                this section.
              </p>
            </Section>

            {/* User Conduct and Responsibilities Section */}
            <Section
              title="5. User Conduct and Responsibilities"
              id="user-conduct"
            >
              <p>
                You agree to use the Services only for lawful purposes and in a
                manner that does not infringe the rights of, restrict or inhibit
                anyone else's use and enjoyment of the Services. Prohibited
                behavior includes, but is not limited to:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  Using the Service for any illegal or unauthorized purpose,
                  including violating any local, state, national or
                  international law or regulation (including, without
                  limitation, laws regarding the export of data or software to
                  and from the US or other countries).
                </ListItem>
                <ListItem>
                  Uploading, posting, emailing, transmitting or otherwise making
                  available any content that is unlawful, harmful, threatening,
                  abusive, harassing, tortious, defamatory, vulgar, obscene,
                  libelous, invasive of another's privacy, hateful, or racially,
                  ethnically or otherwise objectionable or that promotes
                  discrimination, bigotry, racism, hatred, harassment or harm
                  against any individual or group.
                </ListItem>
                <ListItem>
                  Impersonating any person or entity or falsely stating or
                  otherwise misrepresenting your affiliation with a person or
                  entity, including {companyName}.
                </ListItem>
                <ListItem>
                  Transmitting any material that contains software viruses,
                  worms, Trojan horses, time bombs, cancelbots or any other
                  computer code, files or programs designed to interrupt,
                  destroy or limit the functionality of any computer software or
                  hardware or telecommunications equipment.
                </ListItem>
                <ListItem>
                  Interfering with or disrupting the Services or servers or
                  networks connected to the Services or disobeying any
                  requirements, procedures, policies or regulations of networks
                  connected to the Services. This includes attempting to probe,
                  scan or test the vulnerability of any {companyName} system or
                  network or breach any security or authentication measures.
                </ListItem>
                <ListItem>
                  Attempting to gain unauthorized access to any portion of the
                  Services, other accounts, computer systems or networks
                  connected to the Services, through hacking, password mining,
                  or any other means.
                </ListItem>
                <ListItem>
                  Using any automated system, including without limitation
                  "robots," "spiders," "offline readers," or similar data
                  gathering or extraction methods to access the Service in a
                  manner that sends more request messages to the {companyName}{" "}
                  servers than a human can reasonably produce in the same period
                  by using a conventional on-line web browser (except as
                  expressly permitted by {companyName} via a robots.txt file or
                  other mechanism).
                </ListItem>
                <ListItem>
                  Collecting or harvesting any personally identifiable
                  information, including account names, from the Service.
                </ListItem>
              </ul>
            </Section>

            {/* Intellectual Property Rights Section */}
            <Section
              title="6. Intellectual Property Rights"
              id="intellectual-property"
            >
              <p>
                The Service and its original content (excluding Content provided
                by users), features, and functionality are and will remain the
                exclusive property of {companyName} and its licensors. The
                Service is protected by copyright, trademark, patent, trade
                secret, and other intellectual property laws of both [Your
                Country, e.g., the United States] and foreign countries. Our
                trademarks, logos, and trade dress may not be used in connection
                with any product or service without the prior written consent of{" "}
                {companyName}.
              </p>
              <p className="mt-4">
                Subject to your compliance with these Terms, {companyName}{" "}
                grants you a limited, non-exclusive, non-transferable,
                non-sublicensable, revocable license to access and use the
                Services for your personal or internal business purposes as
                intended through the provided functionality of the Services and
                as permitted under these Terms. This license does not include
                any resale or commercial use of our Service or its contents; any
                collection and use of any product listings, descriptions, or
                prices; any derivative use of our Service or its contents; any
                downloading, copying, or other use of account information for
                the benefit of any third party; or any use of data mining,
                robots or similar data gathering and extraction tools. All
                rights not expressly granted to you in these Terms are reserved
                and retained by {companyName} or its licensors, suppliers,
                publishers, rightsholders or other content providers.
              </p>
              <p className="mt-4">
                You retain all ownership rights to the content you submit, post,
                or display on or through the Services ("User Content"). By
                submitting User Content, you grant {companyName} a worldwide,
                non-exclusive, royalty-free, sublicensable, and transferable
                license to use, reproduce, distribute, prepare derivative works
                of, display, and perform the User Content in connection with the
                Service and {companyName}'s (and its successors' and
                affiliates') business, including for promoting and
                redistributing part or all of the Service.
              </p>
            </Section>

            {/* Termination Section */}
            <Section title="7. Termination" id="termination">
              <p>
                We may terminate or suspend your Account and bar access to the
                Service immediately, without prior notice or liability, under
                our sole discretion, for any reason whatsoever and without
                limitation, including but not limited to a breach of the Terms.
                Such termination may result in the forfeiture and destruction of
                all information associated with your Account.
              </p>
              <p className="mt-4">
                If you wish to terminate your Account, you may do so by
                following the instructions on the Service, or you may contact us
                at [Your Support Email, e.g., support@replymasterai.com] to
                request account deletion. All provisions of the Terms which by
                their nature should survive termination shall survive
                termination, including, without limitation, ownership
                provisions, warranty disclaimers, indemnity, and limitations of
                liability. Upon termination, your right to use the Service will
                immediately cease. We may also, in our sole discretion, and at
                any time discontinue providing the Service, or any part thereof,
                with or without notice.
              </p>
            </Section>

            {/* Disclaimers of Warranties Section */}
            <Section title="8. Disclaimers of Warranties" id="disclaimers">
              <p className="font-semibold text-red-600 dark:text-red-400 text-lg">
                THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS.
                YOUR USE OF THE SERVICE IS AT YOUR SOLE RISK. TO THE MAXIMUM
                EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE IS PROVIDED
                WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED,
                STATUTORY OR OTHERWISE, INCLUDING, BUT NOT LIMITED TO, IMPLIED
                WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
                TITLE, QUIET ENJOYMENT, ACCURACY OR NON-INFRINGEMENT.
              </p>
              <p className="mt-4">
                WITHOUT LIMITING THE FOREGOING, {companyName}, ITS SUBSIDIARIES,
                ITS AFFILIATES, AND ITS LICENSORS DO NOT WARRANT THAT THE
                CONTENT IS ACCURATE, RELIABLE, COMPLETE, OR CORRECT; THAT THE
                SERVICE WILL MEET YOUR REQUIREMENTS OR EXPECTATIONS; THAT THE
                SERVICE WILL BE AVAILABLE AT ANY PARTICULAR TIME OR LOCATION,
                UNINTERRUPTED, SECURE OR ERROR-FREE; THAT ANY DEFECTS OR ERRORS
                WILL BE CORRECTED; OR THAT THE SERVICE IS FREE OF VIRUSES OR
                OTHER HARMFUL COMPONENTS. ANY CONTENT DOWNLOADED OR OTHERWISE
                OBTAINED THROUGH THE USE OF THE SERVICE IS DOWNLOADED AT YOUR
                OWN RISK AND YOU WILL BE SOLELY RESPONSIBLE FOR ANY DAMAGE TO
                YOUR COMPUTER SYSTEM OR MOBILE DEVICE OR LOSS OF DATA THAT
                RESULTS FROM SUCH DOWNLOAD OR YOUR USE OF THE SERVICE.
              </p>
              <p className="mt-4">
                {companyName} DOES NOT WARRANT, ENDORSE, GUARANTEE OR ASSUME
                RESPONSIBILITY FOR ANY PRODUCT OR SERVICE ADVERTISED OR OFFERED
                BY A THIRD PARTY THROUGH THE SERVICE OR ANY HYPERLINKED WEBSITE
                OR SERVICE, AND {companyName} WILL NOT BE A PARTY TO OR IN ANY
                WAY MONITOR ANY TRANSACTION BETWEEN YOU AND THIRD-PARTY
                PROVIDERS OF PRODUCTS OR SERVICES.
              </p>
            </Section>

            {/* Limitation of Liability Section */}
            <Section
              title="9. Limitation of Liability"
              id="limitation-liability"
            >
              <p className="font-semibold text-lg">
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT
                SHALL {companyName}, ITS AFFILIATES, AGENTS, DIRECTORS,
                EMPLOYEES, SUPPLIERS OR LICENSORS BE LIABLE FOR ANY INDIRECT,
                PUNITIVE, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR EXEMPLARY
                DAMAGES, INCLUDING WITHOUT LIMITATION DAMAGES FOR LOSS OF
                PROFITS, GOODWILL, USE, DATA, OR OTHER INTANGIBLE LOSSES,
                ARISING OUT OF OR RELATING TO THE USE OF OR INABILITY TO USE
                THIS SERVICE.
              </p>
              <p className="mt-4">
                Under no circumstances will {companyName} be responsible for any
                damage, loss or injury resulting from hacking, tampering or
                other unauthorized access or use of the Service or your account
                or the information contained therein.
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  Your access to or use of or inability to access or use the
                  Service.
                </ListItem>
                <ListItem>
                  Any conduct or content of any third party on the Service,
                  including without limitation, any defamatory, offensive or
                  illegal conduct of other users or third parties.
                </ListItem>
                <ListItem>
                  Any content obtained from the Service, including any reliance
                  on such content.
                </ListItem>
                <ListItem>
                  Unauthorized access, use or alteration of your transmissions
                  or content, whether based on warranty, contract, tort
                  (including negligence) or any other legal theory, whether or
                  not we have been advised of the possibility of such damage,
                  and even if a remedy set forth herein is found to have failed
                  of its essential purpose.
                </ListItem>
              </ul>
              <p className="mt-5 font-semibold text-lg">
                IN NO EVENT SHALL {companyName}'S AGGREGATE LIABILITY FOR ALL
                CLAIMS RELATING TO THE SERVICE EXCEED THE GREATER OF ONE HUNDRED
                U.S. DOLLARS (U.S. $100.00) OR THE AMOUNTS PAID BY YOU TO{" "}
                {companyName} FOR THE PAST THREE (3) MONTHS FOR THE SERVICES IN
                QUESTION, IF ANY.
              </p>
              <p className="mt-4">
                This limitation of liability section applies whether the alleged
                liability is based on contract, tort, negligence, strict
                liability or any other basis, even if {companyName} has been
                advised of the possibility of such damage.
              </p>
            </Section>

            {/* Indemnification Section */}
            <Section title="10. Indemnification" id="indemnification">
              <p>
                You agree to defend, indemnify, and hold harmless {companyName}{" "}
                and its licensee and licensors, and their respective employees,
                contractors, agents, officers, and directors, from and against
                any and all claims, damages, obligations, losses, liabilities,
                costs or debt, and expenses (including but not limited to
                reasonable attorney's fees), resulting from or arising out of:
                (a) your use and access of the Service, by you or any person
                using your account and password; (b) your violation of any term
                of these Terms; (c) your User Content, including {companyName}'s
                use of your User Content in accordance with these Terms; (d)
                your violation of any third-party right, including without
                limitation any right of privacy, publicity rights or
                Intellectual Property Rights; or (e) your violation of any
                applicable law, rule or regulation; or (f) any other party’s
                access and use of the Service with your unique username,
                password or other appropriate security code.
              </p>
            </Section>

            {/* Governing Law and Dispute Resolution Section */}
            <Section
              title="11. Governing Law and Dispute Resolution"
              id="governing-law"
            >
              <p>
                These Terms shall be governed and construed in accordance with
                the laws of [Your Jurisdiction, e.g., "the State of Delaware,
                United States"], without regard to its conflict of law
                provisions.
              </p>
              <p className="mt-4">
                Our failure to enforce any right or provision of these Terms
                will not be considered a waiver of those rights. If any
                provision of these Terms is held to be invalid or unenforceable
                by a court of competent jurisdiction, the remaining provisions
                of these Terms will remain in full force and effect. These
                Terms, together with our Privacy Policy and any other legal
                notices published by {companyName} on the Service, constitute
                the entire agreement between us regarding our Service and
                supersede and replace any prior agreements, oral or written, we
                might have had between us regarding the Service.
              </p>
              <p className="mt-5">
                <strong>Dispute Resolution by Binding Arbitration:</strong>{" "}
                PLEASE READ THIS SECTION CAREFULLY AS IT AFFECTS YOUR RIGHTS.
                Most user concerns can be resolved quickly and to the user's
                satisfaction by emailing our support team at [Your Support
                Email]. In the unlikely event that our support team is unable to
                resolve a complaint you may have (or if {companyName} has not
                been able to resolve a dispute it has with you after attempting
                to do so informally), we each agree to resolve those disputes
                through binding arbitration or small claims court instead of in
                courts of general jurisdiction. Arbitration is more informal
                than a lawsuit in court. Arbitration uses a neutral arbitrator
                instead of a judge or jury, allows for more limited discovery
                than in court, and is subject to very limited review by courts.
                Any arbitration under these Terms will take place on an
                individual basis; class arbitrations and class actions are not
                permitted.
              </p>
              <p className="mt-3">
                The arbitration will be administered by the American Arbitration
                Association ("AAA") under its Commercial Arbitration Rules and,
                where applicable, the Supplementary Procedures for Consumer
                Related Disputes, then in effect (collectively, the "AAA
                Rules"), as modified by this Agreement. The AAA Rules are
                available at{" "}
                <a
                  href="https://www.adr.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center"
                >
                  www.adr.org <ExternalLinkIcon className="w-4 h-4 ml-1" />
                </a>
                . The arbitration shall be conducted in [Your City, Your
                Jurisdiction], unless you and {companyName} agree otherwise.
              </p>
            </Section>

            {/* Changes to Terms Section */}
            <Section title="12. Changes to Terms" id="changes">
              <p>
                We reserve the right, at our sole discretion, to modify or
                replace these Terms at any time. If a revision is material (as
                determined in our sole discretion, which we will make in good
                faith and using common sense), we will make reasonable efforts
                to provide at least thirty (30) days' notice prior to any new
                terms taking effect. What constitutes a material change will be
                determined at our sole discretion. This notice may be provided
                by posting the revised Terms on the Service, by sending an email
                to the address associated with your Account, or through other
                means we deem appropriate.
              </p>
              <p className="mt-4">
                By continuing to access or use our Service after any revisions
                become effective, you agree to be bound by the revised terms. If
                you do not agree to the new terms, in whole or in part, you are
                no longer authorized to use the website and the Service and
                should discontinue use immediately. It is your responsibility to
                check this page periodically for changes.
              </p>
            </Section>

            {/* Contact Information Section */}
            <Section title="13. Contact Information" id="contact">
              <p>
                If you have any questions, concerns or comments about these
                Terms and Conditions or if you need to contact us for any other
                reason, including to report any violations of these Terms,
                please reach out through one of the following methods:
              </p>
              <ul className="list-none space-y-3.5 mt-5 group">
                <ListItem>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:[Your Legal Email, e.g., legal@replymasterai.com]"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    {" "}
                    [Your Legal Email, e.g., legal@replymasterai.com]{" "}
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                </ListItem>
                <ListItem>
                  <strong>Website Contact Form:</strong>{" "}
                  <a
                    href="[Link to your contact page, e.g., /contact]"
                    className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 underline inline-flex items-center group-hover:text-sky-700"
                  >
                    {" "}
                    [Link to your contact page, e.g.,
                    www.replymaster.ai/contact]{" "}
                    <ExternalLinkIcon className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                </ListItem>
                <ListItem>
                  <strong>Mailing Address:</strong> [Your Company's Full Mailing
                  Address, including Street, City, State/Province, Postal Code,
                  Country]
                </ListItem>
              </ul>
              <p className="mt-5">
                We endeavor to respond to all inquiries in a timely and
                professional manner.
              </p>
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

// Basic CSS for pattern-dots if you want to use it (optional, can be removed if not desired)
// You might need to add this to a global CSS file or a <style jsx global> tag in Next.js
/*
.pattern-dots {
  background-image: radial-gradient(currentColor 1px, transparent 1px);
  background-size: 10px 10px;
}
*/
