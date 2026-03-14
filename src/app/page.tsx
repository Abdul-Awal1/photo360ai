"use client";

import React, { useState, useRef, useEffect } from "react";
import { UploadIcon } from "lucide-react";
import { IntroductionSection } from "@/components/LandingPage/IntroductionSection";
import { ImageEditingStepsSection } from "@/components/LandingPage/ImageEditingStepsSection";
import { FinalResultSection } from "@/components/LandingPage/FinalResultSection";
import { UploadImageSection } from "@/components/LandingPage/UploadImageSection";
import { HeroBannerSection } from "@/components/LandingPage/HeroBannerSection";
import { StepsSection } from "@/components/LandingPage/StepsSection";
import { Button } from "@/components/Ui/button";
import { CreatorTestimonialsSection } from "@/components/LandingPage/CreatorTestimonialsSection";
import { Navbar } from "@/components/Navbar/MainNavbar";

// --- Sub-component for Home Content ---
const HomeContent = () => {
  return (
    <>
      <IntroductionSection />
      <ImageEditingStepsSection />
      <FinalResultSection />
      <UploadImageSection />
      <HeroBannerSection />
      <CreatorTestimonialsSection />
      <StepsSection />
    </>
  );
};

export default function LandingPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const childElements = entry.target.querySelectorAll(
            ".animate-on-scroll-child",
          );
          childElements.forEach((child) => {
            child.classList.add("is-visible");
          });
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );
    const targets = document.querySelectorAll(".animate-on-scroll");
    targets.forEach((target) => observer.observe(target));

    return () => {
      targets.forEach((target) => observer.unobserve(target));
    };
  }, []);

  const handleFloatingUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFloatingFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("File selected:", file.name);
    }
  };

  return (
    <div className="flex flex-col items-center relative bg-white w-full overflow-x-hidden min-h-screen">
      <Navbar onUploadClick={handleFloatingUploadClick} />

      <main className="w-full flex-grow">
        <HomeContent />
      </main>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFloatingFileChange}
      />

      <Button
        onClick={handleFloatingUploadClick}
        className="inline-flex items-center gap-1 p-1 fixed right-6 bottom-6 rounded-3xl shadow-[0px_2px_5px_#5d3dff26,0px_8px_8px_#5d3dff21,0px_19px_11px_#5d3dff14,0px_33px_13px_#5d3dff05,0px_52px_14px_transparent] bg-[linear-gradient(135deg,rgba(247,125,255,1)_0%,rgba(70,51,255,1)_100%)] hover:opacity-90 z-50"
      >
        <div className="gap-1 pl-3 pr-4 py-2 inline-flex items-center relative flex-[0_0_auto] rounded-full">
          <UploadIcon className="w-5 h-5 text-white" />
          <span className="font-bold text-white relative w-fit [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[21px] whitespace-nowrap">
            Upload Image
          </span>
        </div>
      </Button>
    </div>
  );
}
