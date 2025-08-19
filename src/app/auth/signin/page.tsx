import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import MainSignInComponentRM from "@/components/Auth/SignIn/MainSignInComponentRM";
export const metadata: Metadata = {
  title: "Sign In",
  description: "This is Signin page",
  // other metadata
};

const SignIn: React.FC = () => {
  return (
    <>
      {/* <MainSignInComponent /> */}
      <MainSignInComponentRM />
    </>
  );
};

export default SignIn;
