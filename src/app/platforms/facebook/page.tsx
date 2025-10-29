import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import PlatformFacebookPage from "@/components/LandingPageVersiontwo/PlatformFacebookPage";

const Page: React.FC = () => {
  return (
    <>
      <PlatformFacebookPage />
    </>
  );
};

export default Page;
