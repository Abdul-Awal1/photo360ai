// File: src/app/components/LandingPage/HowItWorksSection.tsx
import React from "react";

const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: "Connect Your Facebook Page",
      description:
        "Securely link your page in minutes. No complex setup required.",
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
    },
    {
      number: 2,
      title: "AI Listens and Learns",
      description:
        "Our AI starts monitoring all comments and direct messages in real time.",
      bgColor: "bg-green-100",
      textColor: "text-green-600",
    },
    {
      number: 3,
      title: "Auto-Reply and Alert System",
      description:
        "AI replies instantly, detects negative sentiment, and notifies you.",
      bgColor: "bg-red-100",
      textColor: "text-red-600",
    },
    {
      number: 4,
      title: "View Analytics and Grow",
      description:
        "Access your dashboard for insights and focus on business growth.",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-white animate-on-scroll">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          It&apos;s Simple. It&apos;s Smart. It Just Works.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group flex flex-col items-center p-6 bg-gray-50 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-on-scroll-child"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-16 h-16 ${step.bgColor} ${step.textColor} rounded-full flex items-center justify-center text-3xl font-bold mb-4 transition-transform duration-300 group-hover:scale-110`}
              >
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-center">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default HowItWorksSection;
