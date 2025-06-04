import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import VerificationComponent from "@/components/Auth/SignUp/VerificationComponent";
export const metadata: Metadata = {
  title: "Signup Page",
  description: "This is Signup page",
  // other metadata
};

const Verification: React.FC = () => {
  return (
    <>
      <VerificationComponent />
    </>
  );
};

export default Verification;
