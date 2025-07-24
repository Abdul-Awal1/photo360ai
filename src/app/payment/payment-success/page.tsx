import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import Blog from "@/components/Blog/Blog";
import FacebookDataDeletion from "@/components/FacebookDataDeletion/facebookDataDeletion";
import PaymentSuccess from "@/components/Payment/PaymentsSuccess";

const Success: React.FC = () => {
  return (
    <>
      <PaymentSuccess />
    </>
  );
};

export default Success;
