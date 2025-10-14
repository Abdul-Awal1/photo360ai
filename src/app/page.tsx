// File: src/app/page.tsx
"use client"; // This page component uses useEffect for scroll animations
import BenefitsSection from "@/components/LandingPage/ BenefitsSection";
import CTASection from "@/components/LandingPage/CTASection";
import DemoSection from "@/components/LandingPage/DemoSection";
import FAQsSection from "@/components/LandingPage/FAQsSection";
import FeaturesSection from "@/components/LandingPage/FeaturesSection";
import Footer from "@/components/LandingPage/Footer";
import HeroSection from "@/components/LandingPage/HeroSection";
import HowItWorksSection from "@/components/LandingPage/HowItWorksSection";
import IntegrationsSection from "@/components/LandingPage/IntegrationsSection";
import Navbar from "@/components/LandingPage/Navbar";
import PricingSection from "@/components/LandingPage/PricingSection";
import TestimonialsSection from "@/components/LandingPage/TestimonialsSection";
import React, { useEffect } from "react";

// Import Landing Page Components

export default function HomePage() {
  useEffect(() => {
    // IntersectionObserver for scroll animations
    const observerOptions: IntersectionObserverInit = {
      root: null, // relative to document viewport
      rootMargin: "0px",
      threshold: 0.1, // 10% of the item is visible
    };

    const observerCallback: IntersectionObserverCallback = (
      entries,
      observer
    ) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          // Optional: Unobserve after animation to save resources
          // observer.unobserve(entry.target);

          // If the element has children to animate with stagger
          const childElements = entry.target.querySelectorAll(
            ".animate-on-scroll-child"
          );
          childElements.forEach((child) => {
            child.classList.add("is-visible");
          });
        } else {
          // Optional: remove class if you want animation to re-trigger on scroll up
          // entry.target.classList.remove('is-visible');
          // const childElements = entry.target.querySelectorAll('.animate-on-scroll-child');
          // childElements.forEach(child => {
          //   child.classList.remove('is-visible');
          // });
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );
    const targets = document.querySelectorAll(".animate-on-scroll");
    targets.forEach((target) => observer.observe(target));

    // Cleanup observer on component unmount
    return () => {
      targets.forEach((target) => {
        if (target) {
          // Check if target still exists before unobserving
          observer.unobserve(target);
        }
      });
    };
  }, []); // Empty dependency array means this effect runs once on mount and cleans up on unmount

  return (
    <>
      {/* The <Head> component from 'next/head' is used in the Pages Router.
        In the App Router, metadata is handled via the `metadata` object in `layout.tsx` or `page.tsx`.
        The font is imported in globals.css.
      */}
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <HeroSection />
          <HowItWorksSection />
          <BenefitsSection />
          <FeaturesSection />
          <DemoSection />
          {/* <TestimonialsSection /> */}
          <PricingSection />
          <IntegrationsSection />
          <FAQsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
}

// ------- Landing page version 2 start from here ---------------
// "use client";
// import AboutPage from "@/components/LandingPageVersiontwo/AboutPage";
// import AffiliatePage from "@/components/LandingPageVersiontwo/AffiliatePage";
// import AuthPage from "@/components/LandingPageVersiontwo/AuthPage";
// import BlogPage from "@/components/LandingPageVersiontwo/BlogPage";
// import ContactPage from "@/components/LandingPageVersiontwo/ContactPage";
// import FeaturesPage from "@/components/LandingPageVersiontwo/FeaturesPage";
// import FloatingChatbot from "@/components/LandingPageVersiontwo/FloatingChatbot";
// import Footer from "@/components/LandingPageVersiontwo/Footer";
// import GdprPage from "@/components/LandingPageVersiontwo/GdprPage";
// import Header from "@/components/LandingPageVersiontwo/Header";
// import HomePage from "@/components/LandingPageVersiontwo/HomePage";
// import IntegrationsPage from "@/components/LandingPageVersiontwo/IntegrationsPage";
// import PlatformFacebookPage from "@/components/LandingPageVersiontwo/PlatformFacebookPage";
// import PlatformInstagramPage from "@/components/LandingPageVersiontwo/PlatformInstagramPage";
// import PlatformWhatsAppPage from "@/components/LandingPageVersiontwo/PlatformWhatsAppPage";
// import PricingPage from "@/components/LandingPageVersiontwo/PricingPage";
// import PrivacyPolicyPage from "@/components/LandingPageVersiontwo/PrivacyPolicyPage";
// import PurchasePage from "@/components/LandingPageVersiontwo/PurchasePage";
// import RefundPolicyPage from "@/components/LandingPageVersiontwo/RefundPolicyPage";
// import SupportPage from "@/components/LandingPageVersiontwo/SupportPage";
// import TermsOfServicePage from "@/components/LandingPageVersiontwo/TermsOfServicePage";
// import TryDemoPage from "@/components/LandingPageVersiontwo/TryDemoPage";

// import React, { useState, useEffect } from "react";

// export default function App() {
//   const [currentPage, setCurrentPage] = useState("home");

//   // Scroll animation effect — same as in HomePage
//   useEffect(() => {
//     const observerOptions: IntersectionObserverInit = {
//       root: null,
//       rootMargin: "0px",
//       threshold: 0.1,
//     };

//     const observerCallback: IntersectionObserverCallback = (
//       entries,
//       observer
//     ) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("is-visible");

//           const childElements = entry.target.querySelectorAll(
//             ".animate-on-scroll-child"
//           );
//           childElements.forEach((child) => {
//             child.classList.add("is-visible");
//           });
//         }
//       });
//     };

//     const observer = new IntersectionObserver(
//       observerCallback,
//       observerOptions
//     );
//     const targets = document.querySelectorAll(".animate-on-scroll");
//     targets.forEach((target) => observer.observe(target));

//     return () => {
//       targets.forEach((target) => observer.unobserve(target));
//     };
//   }, []);

//   // Page Renderer
//   const renderPage = () => {
//     switch (currentPage) {
//       case "features":
//         return <FeaturesPage />;
//       case "integrations":
//         return <IntegrationsPage />;
//       case "pricing":
//         return <PricingPage setCurrentPage={setCurrentPage} />;
//       case "purchase":
//         return <PurchasePage setCurrentPage={setCurrentPage} />;
//       case "contact":
//         return <ContactPage />;
//       case "about":
//         return <AboutPage />;
//       case "blog":
//         return <BlogPage />;
//       case "support":
//         return <SupportPage />;
//       case "auth":
//         return <AuthPage />;
//       case "try-demo":
//         return <TryDemoPage />;
//       case "platform-facebook":
//         return <PlatformFacebookPage />;
//       case "platform-instagram":
//         return <PlatformInstagramPage />;
//       case "platform-whatsapp":
//         return <PlatformWhatsAppPage />;
//       case "affiliate":
//         return <AffiliatePage setCurrentPage={setCurrentPage} />;
//       case "terms":
//         return <TermsOfServicePage />;
//       case "privacy":
//         return <PrivacyPolicyPage />;
//       case "gdpr":
//         return <GdprPage />;
//       case "refund":
//         return <RefundPolicyPage />;
//       case "home":
//       default:
//         return <HomePage setCurrentPage={setCurrentPage} />;
//     }
//   };

//   return (
//     <>
//       {/* Global inline styles — same style grouping as before */}
//       <style>{`

//       `}</style>

//       {/* Structured Layout — same as HomePage */}
//       <div className="min-h-screen flex flex-col">
//         <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
//         <main className="flex-grow">{renderPage()}</main>
//         <Footer setCurrentPage={setCurrentPage} />
//         <FloatingChatbot />
//       </div>
//     </>
//   );
// }

// // ------- Landing page version 2 end   here ---------------
