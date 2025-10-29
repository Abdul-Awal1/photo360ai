// --- Hero Section ---
"use client";
import React from "react";
interface HeroSectionProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}
const HeroSection: React.FC<HeroSectionProps> = ({
  onLoginClick,
  onSignupClick,
}) => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-4">
          Become a Reply Master AI Affiliate
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-8">
          Earn Recurring Commissions Forever. Refer businesses to Reply Master
          AI, and get rewarded every month.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={onSignupClick}
            className="bg-blue-600 text-white font-bold text-lg py-4 px-8 rounded-lg shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-transform transform hover:scale-105 w-full sm:w-auto"
          >
            Become an Affiliate Now
          </button>
          <button
            onClick={onLoginClick}
            className="bg-slate-100 text-slate-800 font-bold text-lg py-4 px-8 rounded-lg border border-slate-300 hover:bg-slate-200 transition-colors w-full sm:w-auto"
          >
            Login
          </button>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          It's free to join and takes less than 2 minutes.
        </p>
      </div>
    </section>
  );
};
export default HeroSection;
