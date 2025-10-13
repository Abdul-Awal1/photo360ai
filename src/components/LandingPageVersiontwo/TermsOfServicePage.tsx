"use client";
import React, { useState, useEffect } from "react";
import LegalPageLayout from "./LegalPageLayout";

const TermsOfServicePage = () => (
  <LegalPageLayout title="Terms of Service">
    <p>
      Welcome to Reply Master AI. By accessing or using our services, you agree
      to be bound by these Terms of Service. Please read them carefully.
    </p>
    <h2>1. Your Account</h2>
    <p>
      To use our services, you must create an account. You are responsible for
      safeguarding your password and for any activities or actions under your
      account. You must notify us immediately upon becoming aware of any breach
      of security or unauthorized use of your account.
    </p>
    <h2>2. Use of Services</h2>
    <p>
      You may use our services only in compliance with these Terms and all
      applicable laws. You may not use our services in any manner that could
      damage, disable, overburden, or impair them. We reserve the right to
      terminate or suspend your account at any time for any violation.
    </p>
    <h2>3. Content</h2>
    <p>
      Our service allows you to post, link, store, share and otherwise make
      available certain information. You are responsible for the content that
      you post on or through the service, including its legality, reliability,
      and appropriateness.
    </p>
    <h2>4. Subscriptions</h2>
    <p>
      Some parts of the Service are billed on a subscription basis. You will be
      billed in advance on a recurring and periodic basis. Subscriptions
      automatically renew unless you cancel it or we cancel it.
    </p>
  </LegalPageLayout>
);
export default TermsOfServicePage;
