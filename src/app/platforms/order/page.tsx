import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import OrderManagement from "@/components/LandingPageVersiontwo/OrderManagement";

const Page: React.FC = () => {
  return (
    <>
      <OrderManagement />
    </>
  );
};

export default Page;
