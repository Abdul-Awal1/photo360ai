import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import PlatformWhatsAppPage from "@/components/LandingPageVersiontwo/PlatformWhatsAppPage";

const Page: React.FC = () => {
  return (
    <>
      <PlatformWhatsAppPage />
    </>
  );
};

export default Page;
