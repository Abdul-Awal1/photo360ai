import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import MainSignUpCompopnent from "@/components/Auth/SignUp/MainSignUpCompopnent";
export const metadata: Metadata = {
  title: "Sign Up",
  description: "This is Signup page",
  // other metadata
};

const SignUp: React.FC = () => {
  return (
    <>
      <MainSignUpCompopnent />
    </>
  );
};

export default SignUp;
