// File: src/app/components/LandingPage/HeroSection.tsx
import React from 'react';
import SmoothScrollLink from './SmoothScrollLink'; 
import Link from 'next/link'; 

const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="gradient-bg-hero text-white py-20 md:py-32 text-center rounded-b-3xl shadow-xl relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Your AI-Powered Facebook Page Manager is Here.
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto opacity-90">
          <strong>Reply Master AI</strong> instantly replies to comments, inbox messages, detects negativity,
          and notifies admins – all in real time.
        </p>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          {/* --- START OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
          <Link href="/auth/signup" className="btn-primary">
            Start Free Trial
          </Link>
          {/* --- END OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
          <SmoothScrollLink href="#demo" className="btn-secondary">
            Watch Demo
          </SmoothScrollLink>
        </div>
        <p className="mt-4 text-sm opacity-80">No credit card required. Cancel anytime.</p>

        <div className="relative w-full max-w-4xl mx-auto mt-16 md:mt-24 h-64 md:h-80 bg-white  rounded-xl shadow-2xl flex items-center justify-center p-4">
          <div className="absolute top-4 left-4 right-4 h-4 bg-gray-700 rounded-t-lg opacity-70"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1/2 h-full flex flex-col justify-around p-4">
              <div className="bg-blue-500 text-white p-3 rounded-lg rounded-bl-none self-start chat-bubble-animated" style={{ animationDelay: '0s' }}>
                Hi, how can I help?
              </div>
              <div className="bg-gray-200 text-gray-800 p-3 rounded-lg rounded-br-none self-end chat-bubble-animated" style={{ animationDelay: '1s' }}>
                Is your store open today?
              </div>
              <div className="bg-blue-500 text-white p-3 rounded-lg rounded-bl-none self-start chat-bubble-animated" style={{ animationDelay: '2s' }}>
                Yes, we&apos;re open until 6 PM!
              </div>
            </div>
          </div>
          <div className="absolute -bottom-16 -right-16 w-32 h-32 md:w-48 md:h-48 bg-[#1d4ed8] rounded-full flex items-center justify-center text-white text-5xl font-bold ai-illustration-float opacity-80">
            🤖
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
