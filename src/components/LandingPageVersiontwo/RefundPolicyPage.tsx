"use client";
import React, { useState, useEffect } from "react";
import LegalPageLayout from "./LegalPageLayout";

const RefundPolicyPage = () => (
  <LegalPageLayout title="Refund & Cancellation Policy">
    <p>
      <strong>Last updated: 01/10/2025</strong>
    </p>
    <h3>1. Introduction</h3>
    <p>
      At ReplyMaster.ai, we aim to provide you high-quality AI-powered services.
      This Refund & Cancellation Policy describes how refunds are handled for
      payments made through SSLCommerz (for Bangladeshi customers) and Stripe
      (for global customers).
    </p>
    <h3>2. Refund Eligibility</h3>
    <p>
      Refund eligibility depends on the type of product or service, time elapsed
      since purchase, and usage. For digital services and subscriptions, we
      offer refunds only in certain cases.
    </p>
    <h3>3. Refund Window & Process</h3>
    <p>
      For both SSLCommerz and Stripe payments, the refund request must be made
      within 7 days from the date of service activation or delivery. Refunds
      will be issued to the same payment method used for the original
      transaction.
    </p>
    <h3>4. Cancellation Policy</h3>
    <p>
      You can cancel your subscription at any time via your account settings.
      The cancellation becomes effective at the end of the current billing
      period. We do not offer prorated refunds for unused days left in the
      period.
    </p>
    <h3>5. How to Request a Refund</h3>
    <p>
      Contact our support team via email at support@replymaster.ai with your
      order ID, transaction ID, email used, and reason for the refund.
    </p>
  </LegalPageLayout>
);

export default RefundPolicyPage;
