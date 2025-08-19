"use client";
import ForgotPasswordEmailComponent from "@/components/Auth/ForgotPassword/ForgotPasswordEmailComponent";
import ForgotPasswordEmailComponentRM from "@/components/Auth/ForgotPassword/ForgotPasswordResetPasswordComponeentRM";
import React, { useEffect, useState } from "react";

const page: React.FC = () => {
  return (
    <>
      <ForgotPasswordEmailComponentRM />
    </>
  );
};

export default page;
