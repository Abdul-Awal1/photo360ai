// --- Final CTA Section ---
"use client";
import React from "react";
interface FinalCTAProps {
  onSignupClick: () => void;
}
const FinalCTA: React.FC<FinalCTAProps> = ({ onSignupClick }) => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-r from-violet-600 to-pink-500">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Start Earning?
        </h2>
        <p className="text-lg text-violet-200 max-w-2xl mx-auto mb-8">
          Join a community of partners who are earning recurring income by
          promoting a product they believe in.
        </p>
        <button
          onClick={onSignupClick}
          className="bg-white text-violet-600 font-bold py-4 px-10 rounded-lg text-xl transition transform hover:scale-105 shadow-2xl"
        >
          Join the Affiliate Program Today
        </button>
      </div>
    </section>
  );
};
export default FinalCTA;
