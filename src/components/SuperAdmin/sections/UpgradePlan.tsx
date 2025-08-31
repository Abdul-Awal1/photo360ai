"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, CheckCircle } from "lucide-react";
import Link from "next/link";

const UpgradePlan: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );

  const getPrice = (basePrice: string) => {
    const price = parseFloat(basePrice);
    return billingCycle === "yearly"
      ? (price * 12 * 0.8).toFixed(0)
      : price.toFixed(0);
  };

  const plansData = [
    {
      name: "Free Trial",
      isFree: true,
      priceLabel: "Free Trial - 14 days",
      description: "Experience Reply Master AI for 14 days.",
      features: [
        "Auto-reply to comments",
        "Negative feedback detection",
        "Real-time notifications",
        "Limited AI responses",
      ],
      buttonText: "Start Free Trial",
      comingSoon: false,
      bgColor: "bg-blue-600",
      textColor: "text-white",
      borderColor: "border-blue-700",
      buttonClass: "bg-white text-blue-600 hover:bg-blue-50",
    },
    // {
    //   name: "Starter",
    //   isFree: false,
    //   priceValue: "29",
    //   description: "Perfect for small businesses and growing pages.",
    //   features: [
    //     "All Free Trial features",
    //     "Unlimited AI responses",
    //     "Basic analytics dashboard",
    //     "Single Facebook Page",
    //     "Email support",
    //   ],
    //   buttonText: "Coming Soon",
    //   comingSoon: true,
    //   bgColor: "bg-white",
    //   textColor: "text-gray-800",
    //   borderColor: "border-gray-300",
    //   buttonClass: "bg-gray-300 text-gray-500 cursor-not-allowed",
    // },
    {
      name: "Pro",
      isFree: false,
      priceValue: "59",
      description: "For businesses needing advanced features.",
      features: [
        "All Starter features",
        "Customizable Knowledge Base",
        "Multi-Page Support (up to 5)",
        "Advanced analytics & reports",
        "Priority email support",
      ],
      buttonText: "Coming Soon",
      comingSoon: true,
      bgColor: "bg-white",
      textColor: "text-gray-800",
      borderColor: "border-gray-300",
      buttonClass: "bg-gray-300 text-gray-500 cursor-not-allowed",
    },
    {
      name: "Enterprise",
      isFree: false,
      priceValue: "99",
      description: "Tailored solutions for large organizations.",
      features: [
        "All Pro features",
        "Unlimited Pages & Admins",
        "Dedicated account manager",
        "Custom integrations",
        "24/7 Phone Support",
      ],
      buttonText: "Coming Soon",
      comingSoon: true,
      bgColor: "bg-white",
      textColor: "text-gray-800",
      borderColor: "border-gray-300",
      buttonClass: "bg-gray-300 text-gray-500 cursor-not-allowed",
    },
  ];

  // simple scroll animation just for this component
  const sectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="py-16 px-4 transition-all duration-700 opacity-0 translate-y-10"
      style={{
        background: "linear-gradient(135deg, #f0f9ff, #e0f2fe)",
      }}
    >
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose the plan that's right for your business and start automating
          your Facebook engagement today.
        </p>

        {/* Toggle Buttons */}
        <div className="flex justify-center mb-10">
          <div className="bg-white rounded-full p-1 flex space-x-1 shadow-md border border-gray-200">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base ${
                billingCycle === "monthly"
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base flex items-center ${
                billingCycle === "yearly"
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Yearly
              <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-28 items-stretch">
          {plansData.map((plan, index) => (
            <div
              key={index}
              className={`relative flex flex-col rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border ${plan.bgColor} ${plan.textColor} ${plan.borderColor} hover:-translate-y-2`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-800 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center">
                <Star size={14} className="mr-1 text-yellow-600" />
                {!plan.comingSoon ? "Free" : "Coming Soon"}
              </div>

              <div className="p-6 lg:p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-3">{plan.name}</h3>
                <p className="mb-6 h-16 text-sm">{plan.description}</p>

                <div className="mb-6">
                  {plan.isFree ? (
                    <span className="text-2xl font-bold">
                      {plan.priceLabel}
                    </span>
                  ) : (
                    <span className="text-5xl font-extrabold">
                      ${getPrice(plan.priceValue)}
                    </span>
                  )}
                </div>

                <ul className="text-left space-y-3 mb-8 flex-grow text-sm">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start">
                      <CheckCircle
                        size={18}
                        className={`mr-2 mt-0.5 flex-shrink-0 ${
                          plan.comingSoon ? "text-gray-300" : "text-green-500"
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.comingSoon ? (
                  <button
                    disabled
                    className={`w-full text-center py-3 px-6 rounded-lg font-semibold text-base ${plan.buttonClass}`}
                  >
                    {plan.buttonText}
                  </button>
                ) : (
                  <Link
                    href="/auth/signin"
                    className={`w-full text-center py-3 px-6 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 shadow-md hover:shadow-lg text-base ${plan.buttonClass}`}
                  >
                    {plan.buttonText}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpgradePlan;
