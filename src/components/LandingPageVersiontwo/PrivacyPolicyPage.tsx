"use client";
import React, { useState, useEffect } from "react";
import LegalPageLayout from "./LegalPageLayout";

const PrivacyPolicyPage = () => (
  <LegalPageLayout title="Privacy Policy">
    <p>
      Your privacy is important to us. It is Reply Master AI's policy to respect
      your privacy regarding any information we may collect from you across our
      website, and other sites we own and operate.
    </p>
    <h2>1. Information We Collect</h2>
    <p>
      <strong>Log data:</strong> When you visit our website, our servers may
      automatically log the standard data provided by your web browser. It may
      include your computer’s Internet Protocol (IP) address, your browser type
      and version, the pages you visit, the time and date of your visit, the
      time spent on each page, and other details.
    </p>
    <p>
      <strong>Personal Information:</strong> We may ask for personal
      information, such as your name, email, social media profiles, and payment
      information.
    </p>
    <h2>2. Legal Bases for Processing</h2>
    <p>
      We will process your personal information lawfully, fairly, and in a
      transparent manner. We collect and process information about you only
      where we have legal bases for doing so.
    </p>
    <h2>3. Security of Your Information</h2>
    <p>
      We use commercially acceptable means to protect your personal information
      from loss or theft, as well as unauthorized access, disclosure, copying,
      use, or modification.
    </p>
  </LegalPageLayout>
);
export default PrivacyPolicyPage;
