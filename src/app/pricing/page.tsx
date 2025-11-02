import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import Blog from "@/components/Blog/Blog";
import UpgradePlan from "@/components/SuperAdmin/sections/UpgradePlan";

const Page: React.FC = () => {
  return (
    <>
      <UpgradePlan />
    </>
  );
};

export default Page;
