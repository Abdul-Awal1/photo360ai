import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import TermsService from "@/components/TermsService/TermsService";
import TryDemo from "@/components/TryDemo/TryDemo";
// export const metadata: Metadata = {
//   title: "Sign In",
//   description: "This is Signin page",
//   // other metadata
// };

const Page: React.FC = () => {
  return (
    <>
      <TryDemo />
    </>
  );
};

export default Page;
