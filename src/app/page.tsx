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
