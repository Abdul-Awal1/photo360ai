// File: src/app/components/LandingPage/CTASection.tsx
import React from 'react';
import Link from 'next/link'; 

const CTASection: React.FC = () => {
  return (
    <section className="gradient-bg-cta text-white py-20 text-center rounded-t-3xl shadow-xl animate-on-scroll">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Let AI Manage Your Facebook Page – So You Can Manage Your Business.
        </h2>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">
          Stop wasting time on repetitive tasks and start building stronger customer relationships.
        </p>
        {/* --- START OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
        <Link href="/auth/signin" className="btn-primary bg-white text-blue-600 hover:bg-gray-100">
          Get Started Free
        </Link>
        {/* --- END OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
      </div>
    </section>
  );
};
export default CTASection;