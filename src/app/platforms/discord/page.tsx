import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import PlatformDiscordPage from "@/components/LandingPageVersiontwo/PlatformDiscordPage";

const Page: React.FC = () => {
  return (
    <>
      <PlatformDiscordPage />
    </>
  );
};

export default Page;
