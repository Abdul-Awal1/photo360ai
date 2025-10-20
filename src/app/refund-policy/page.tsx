import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import RefundAndCancellationPolicy from "@/components/RefundPolicy/RefundAndCancellationPolicy";

// export const metadata: Metadata = {
//   title: "Sign In",
//   description: "This is Signin page",
//   // other metadata
// };

const Page: React.FC = () => {
  return (
    <>
      <RefundAndCancellationPolicy />
    </>
  );
};

export default Page;
