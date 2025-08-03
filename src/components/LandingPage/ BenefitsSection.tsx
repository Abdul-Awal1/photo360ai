// File: src/app/components/LandingPage/BenefitsSection.tsx
import React from "react";
import {
  Clock,
  TrendingUp,
  AlertCircle,
  AlertTriangle,
  Zap,
  CheckCircle,
  Brain,
} from "lucide-react";

const BenefitsSection: React.FC = () => {
  const beforeBenefits = [
    {
      icon: <Clock className="inline mr-2 text-red-500" size={24} />,
      text: "Time Drain:",
      detail: "Endless hours spent on manual replies.",
    },
    {
      icon: (
        <TrendingUp
          className="inline mr-2 text-red-500 transform -scale-y-100"
          size={24}
        />
      ),
      text: "Missed Opportunities:",
      detail: "Slow responses lead to lost engagement.",
    },
    {
      icon: <AlertCircle className="inline mr-2 text-red-500" size={24} />,
      text: "Reputation Risks:",
      detail: "Negative comments slip by unnoticed.",
    },
    {
      icon: <AlertTriangle className="inline mr-2 text-red-500" size={24} />,
      text: "Overwhelm:",
      detail: "Juggling comments and business growth.",
    },
  ];
  const afterBenefits = [
    {
      icon: <Zap className="inline mr-2 text-green-600" size={24} />,
      text: "Instant Engagement:",
      detail: "AI-powered replies, 24/7.",
    },
    {
      icon: <CheckCircle className="inline mr-2 text-green-600" size={24} />,
      text: "Brand Protection:",
      detail: "Real-time negative feedback alerts.",
    },
    {
      icon: <Brain className="inline mr-2 text-green-600" size={24} />,
      text: "Smart Q&A:",
      detail: "AI answers common questions accurately.",
    },
    {
      icon: <TrendingUp className="inline mr-2 text-green-600" size={24} />,
      text: "Boosted Growth:",
      detail: "Focus on strategy, not manual tasks.",
    },
  ];

  return (
    <section id="benefits" className="py-16 bg-gray-100 animate-on-scroll">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          The Facebook Page Struggle is Over.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch h-full">
          <div
            className="text-left bg-white p-6 rounded-lg shadow-lg animate-on-scroll-child hover:shadow-xl transition-shadow duration-300 h-full "
            style={{ transitionDelay: `0ms` }}
          >
            <h3 className="text-2xl font-semibold text-gray-700 mb-4 mt-5">
              Before Reply Master AI:
            </h3>
            <ul className="space-y-3 text-lg pb-10">
              {beforeBenefits.map((item, index) => (
                <li key={index} className="text-gray-600 flex items-start">
                  <span className="font-semibold text-red-500 w-10 flex-shrink-0 pt-0">
                    {item.icon}
                  </span>
                  <span>
                    <strong className="text-gray-700">{item.text}</strong>{" "}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="text-left bg-white p-6 rounded-lg shadow-lg animate-on-scroll-child hover:shadow-xl transition-shadow duration-300 h-full"
            style={{ transitionDelay: `100ms` }}
          >
            <h3 className="text-2xl font-semibold text-gray-700 mb-4 mt-4">
              With Reply Master AI:
            </h3>
            <ul className="space-y-3 text-lg pb-10">
              {afterBenefits.map((item, index) => (
                <li key={index} className="text-blue-600 flex items-start">
                  <span className="font-semibold text-green-600 w-10 flex-shrink-0 pt-0">
                    {item.icon}
                  </span>
                  <span>
                    <strong className="text-gray-700">{item.text}</strong>{" "}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
export default BenefitsSection;
