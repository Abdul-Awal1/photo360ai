"use client";
import React from "react";
import { LogIn, Share2, TrendingUp } from "lucide-react";

// --- How It Works Section ---
const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      icon: <LogIn className="text-blue-500" />,
      title: "1. Sign Up for Free",
      description:
        "Register as an affiliate and get instant access to your dashboard and unique referral link.",
    },
    {
      icon: <Share2 className="text-green-500" />,
      title: "2. Promote Your Link",
      description:
        "Share your link on your website, blog, social media, email lists, or other channels.",
    },
    {
      icon: <TrendingUp className="text-purple-500" />,
      title: "3. Earn Recurring Income",
      description:
        "When someone subscribes via your link, you get 20% commission every billing cycle as long as they stay active.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
          How It Works
        </h2>
        <div className="relative">
          <div
            className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 hidden md:block"
            aria-hidden="true"
          ></div>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl text-center border border-slate-200 z-10 shadow-md"
              >
                <div className="flex justify-center items-center mb-4 w-16 h-16 mx-auto bg-slate-100 rounded-full">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default HowItWorksSection;
