"use client";
import React, { useEffect, useState, Suspense } from "react";
import { Metadata } from "next";
import ReciveDataFromDiscord from "@/components/Discord/ReciveDataFromDiscord";

const Page: React.FC = () => {
  return (
    <>
      <Suspense fallback={<div>Loading contact form...</div>}>
        <ReciveDataFromDiscord />
      </Suspense>
    </>
  );
};

export default Page;
