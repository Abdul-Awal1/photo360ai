import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import AboutUs from "@/components/AboutUs/AboutUs";

const Privacy: React.FC = () => {
  // console.log("Hello");
  return (
    <>
      <AboutUs />
    </>
  );
};

export default Privacy;
