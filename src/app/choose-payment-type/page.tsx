import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import ChoosePaymentType from "@/components/Payment/ChoosePaymentType";

const Page: React.FC = () => {
  return (
    <>
      <ChoosePaymentType />{" "}
    </>
  );
};

export default Page;
