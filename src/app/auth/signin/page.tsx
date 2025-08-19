import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import MainSignInComponentNew from "@/components/Auth/SignIn/MainSignInComponentNew";
export const metadata: Metadata = {
  title: "Sign In",
  description: "This is Signin page",
  // other metadata
};

const SignIn: React.FC = () => {
  return (
    <>
      {/* <MainSignInComponent /> */}
      <MainSignInComponentNew />
    </>
  );
};

export default SignIn;
