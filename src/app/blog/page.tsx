import React, { useEffect, useState } from "react";
import { Metadata } from "next";
import axios from "axios";
import { useRouter } from "next/navigation";
import Blog from "@/components/Blog/Blog";

const Privacy: React.FC = () => {
  return (
    <>
      <Blog />
    </>
  );
};

export default Privacy;
