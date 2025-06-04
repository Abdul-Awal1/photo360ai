import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import PrivacyPolicy from "@/components/PrivacyPolicy/PrivacyPolicy";

// export const metadata: Metadata = {
//   title: "Sign In",
//   description: "This is Signin page",
//   // other metadata
// };

const Privacy: React.FC = () => {
  return (
    <>
      <PrivacyPolicy />
    </>
  );
};

export default Privacy;
