// --- Commission Tiers Section ---
"use client";
import React from "react";
const CommissionTiersSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
          Commission Model & Structure
        </h2>
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 font-semibold text-slate-700">
                  Tier / Milestone
                </th>
                <th className="p-4 font-semibold text-slate-700">
                  Commission Rate
                </th>
                <th className="p-4 font-semibold text-slate-700">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <td className="p-4 font-medium">Base (all affiliates)</td>
                <td className="p-4 font-medium text-blue-600">20% recurring</td>
                <td className="p-4 text-slate-600">
                  You get 20% of subscription payments every cycle.
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-4 font-medium">
                  Mid Level (e.g. after 10 referrals)
                </td>
                <td className="p-4 font-medium text-blue-600">25% recurring</td>
                <td className="p-4 text-slate-600">
                  Unlock this after bringing in 10 clients.
                </td>
              </tr>
              <tr>
                <td className="p-4 font-medium">
                  Top Level / VIP (e.g. after 50 referrals)
                </td>
                <td className="p-4 font-medium text-blue-600">30% recurring</td>
                <td className="p-4 text-slate-600">
                  Highest rate for high-performing affiliates.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="text-center max-w-4xl mx-auto mt-6 text-slate-600 space-y-2 text-sm">
          <p>
            Commission is based on the net price paid (after discounts,
            excluding taxes).
          </p>
          <p>
            If a referred customer upgrades, downgrades, or renews, your
            commission adjusts accordingly.
          </p>
        </div>
      </div>
    </section>
  );
};
export default CommissionTiersSection;
