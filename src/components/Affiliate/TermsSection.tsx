// --- Terms Section ---
"use client";
import { Scale, ShieldCheck } from "lucide-react";
import React from "react";

const TermsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 max-w-5xl">
        <div>
          <h3 className="text-2xl font-bold mb-4 flex items-center">
            <ShieldCheck className="mr-2 text-blue-600" /> Eligibility & Terms
          </h3>
          <ul className="list-disc list-inside text-slate-600 space-y-2">
            <li>
              Anyone aged 18+ or legally acting on behalf of a business can
              join.
            </li>
            <li>
              You agree to abide by our affiliate marketing guidelines (no
              trademark misuse, spam, or misleading claims).
            </li>
            <li>
              We reserve the right to reject or remove affiliates for
              violations.
            </li>
            <li>
              We retain the right to modify commission rates or policies, but
              will provide at least 30 days’ notice for major changes.
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-4 flex items-center">
            <Scale className="mr-2 text-blue-600" /> Payout & Withdrawal
          </h3>
          <ul className="list-disc list-inside text-slate-600 space-y-2">
            <li>Minimum withdrawal threshold: $50.</li>
            <li>
              Payouts processed monthly (e.g., every 7–10th) once threshold is
              reached.
            </li>
            <li>
              Payment methods: PayPal, bank transfer, or local alternatives.
            </li>
            <li>
              Affiliate bears transfer costs, if any. Currencies and fees may
              vary by region.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
export default TermsSection;
