"use client";
import React, { useState, useEffect } from "react";
import LegalPageLayout from "./LegalPageLayout";

const GdprPage = () => (
  <LegalPageLayout title="GDPR Compliance Policy">
    <p>
      <strong>Last Updated: 01/10/2025</strong>
    </p>
    <p>
      Reply Master AI is committed to complying with the EU General Data
      Protection Regulation (GDPR). This policy explains how we collect, use,
      store, and protect personal data of individuals located in the European
      Union (EU) and European Economic Area (EEA).
    </p>
    <h3>1. Data Controller</h3>
    <p>
      Reply Master AI acts as the Data Controller for the personal information
      you provide to us through our platform, unless otherwise specified.
    </p>
    <h3>2. Legal Basis for Processing</h3>
    <p>
      We process personal data only where lawful under GDPR, including:
      Contractual necessity, Consent, Legitimate interests, and Legal
      obligations.
    </p>
    <h3>3. Data Subject Rights under GDPR</h3>
    <p>
      If you are an EU/EEA resident, you have the right to access, rectify,
      erase, restrict processing, data portability, object, and withdraw
      consent. To exercise these rights, please contact us at
      support@replymaster.ai.
    </p>
    <h3>4. Data Transfers Outside the EU/EEA</h3>
    <p>
      Our services may process and store data outside the EU/EEA. When we
      transfer data internationally, we ensure adequate safeguards such as
      Standard Contractual Clauses (SCCs).
    </p>
    <h3>5. Data Retention</h3>
    <p>
      We retain personal data only as long as necessary for the purposes for
      which it was collected.
    </p>
    <h3>6. Security Measures</h3>
    <p>
      We implement technical and organizational measures including encryption
      and access control to protect personal data.
    </p>
    <h3>7. Contact Information</h3>
    <p>
      If you have any concerns about GDPR compliance, please contact our Data
      Protection Officer (DPO) at support@replymaster.ai.
    </p>
  </LegalPageLayout>
);
export default GdprPage;
