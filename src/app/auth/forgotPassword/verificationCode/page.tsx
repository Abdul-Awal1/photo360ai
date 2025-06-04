"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import ForgotPasswordVerificationCodeComponent from "@/components/Auth/ForgotPassword/ForgotPasswordVerificationCodeComponent";
const page: React.FC = () => {
  return (
    <>
      <ForgotPasswordVerificationCodeComponent />
    </>
  );
};

export default page;
