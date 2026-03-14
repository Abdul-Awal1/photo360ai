"use client";

import React from "react";
import PricingPlan from "@/components/Pricing/PricingPlan";
import { Navbar } from "@/components/Navbar/MainNavbar";
import StorageAddOnsSection from "@/components/Pricing/StorageAddOnsSection";
import Faq from "@/components/Pricing/faq";
import { StepsSection } from "@/components/LandingPage/StepsSection";

const Page: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-20">
      <Navbar forceScrolled={true} />
      <PricingPlan />
      <StorageAddOnsSection />
      <Faq />
      <StepsSection />
    </div>
  );
};

export default Page;
