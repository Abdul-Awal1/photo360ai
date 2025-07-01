import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import ContactUs from "@/components/ContactUs/ContactUs";

const Privacy: React.FC = () => {
  return (
    <>
      <ContactUs />
    </>
  );
};

export default Privacy;
