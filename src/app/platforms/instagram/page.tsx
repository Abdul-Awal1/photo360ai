import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import PlatformInstagramPage from "@/components/LandingPageVersiontwo/PlatformInstagramPage";

const Page: React.FC = () => {
  return (
    <>
      <PlatformInstagramPage />
    </>
  );
};

export default Page;
