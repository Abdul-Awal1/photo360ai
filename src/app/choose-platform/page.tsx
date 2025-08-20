import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import MainSignInComponent from "@/components/Auth/SignIn/MainSignInCompopnent";

const Page: React.FC = () => {
  return (
    <>
      <MainSignInComponent />{" "}
    </>
  );
};

export default Page;
