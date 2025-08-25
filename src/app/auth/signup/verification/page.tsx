"use client";
import React, { useEffect, useState } from "react";
// import { Metadata } from "next";
import axios from "axios";
import VerificationComponent from "@/components/Auth/SignUp/VerificationComponent";
import MetaPixel from "@/components/common/MetaPixel"; // only if you created a component for the pixel script
// export const metadata: Metadata = {
//   title: "Signup Page",
//   description: "This is Signup page",
//   // other metadata
// };

const Page: React.FC = () => {
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "PageView"); // or use a custom event
      // Example: (window as any).fbq("trackCustom", "VerificationPageVisited");
    }
  }, []);
  return (
    <>
      {/* <MetaPixel /> */}
      <VerificationComponent />
    </>
  );
};

export default Page;
