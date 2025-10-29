import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import FeaturesPage from "@/components/Features/FeaturesPage";

const Page: React.FC = () => {
  return (
    <>
      <FeaturesPage />
    </>
  );
};

export default Page;
