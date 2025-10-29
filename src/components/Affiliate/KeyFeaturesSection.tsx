"use client";
import React from "react";
import { Award, Banknote, BookOpen, Gift, LayoutDashboard } from "lucide-react";

// --- Key Features Section ---
const KeyFeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <Award size={28} />,
      title: "Lifetime Recurring Commission",
      description:
        "Earn a percentage of every payment your referrals make — for as long as they remain customers.",
    },
    {
      icon: <Gift size={28} />,
      title: "Commission Tiers & Bonuses",
      description:
        "Increase your commission rate as you refer more clients and earn bonuses for hitting milestones.",
    },
    {
      icon: <LayoutDashboard size={28} />,
      title: "Dedicated Affiliate Dashboard",
      description:
        "Track clicks, conversions, revenue, and payout history in real time with our easy-to-use dashboard.",
    },
    {
      icon: <BookOpen size={28} />,
      title: "Marketing Resources Provided",
      description:
        "Get ready-made banners, social media posts, email templates, and content to help you promote effectively.",
    },
    {
      icon: <Banknote size={28} />,
      title: "Flexible Payouts",
      description:
        "Withdraw your earnings via local preference once you hit the minimum threshold.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
          Key Features & Benefits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-50/70 p-6 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-blue-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default KeyFeaturesSection;
