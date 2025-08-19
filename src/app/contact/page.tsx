import React, { useEffect, useState, Suspense } from "react";
import { Metadata } from "next";
import ContactUs from "@/components/ContactUs/ContactUs";

const Privacy: React.FC = () => {
  return (
    <>
      {/* <Suspense fallback={<div>Loading contact form...</div>}> */}
      <ContactUs />
      {/* </Suspense> */}
    </>
  );
};

export default Privacy;
