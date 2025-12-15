import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import PlatformTelegramPage from "@/components/LandingPageVersiontwo/PlatformTelegramPage";

const Page: React.FC = () => {
  return (
    <>
      <PlatformTelegramPage />
    </>
  );
};

export default Page;
