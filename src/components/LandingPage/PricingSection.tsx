// File: src/app/components/LandingPage/PricingSection.tsx
"use client";

import React, { useState } from "react";
import { Star, CheckCircle } from "lucide-react";
import Link from "next/link";

const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );

  const plansData = {
    monthly: [
      {
        name: "Free Trial",
        price: "Free",
        description: "Experience Reply Master AI for 7 days.",
        features: [
          "Auto-reply to comments",
          "Inbox message handling",
          "Negative feedback detection",
          "Real-time notifications",
          "Limited AI responses",
        ],
        buttonText: "Start Free Trial",
        popular: false,
        bgColor: "bg-white",
        textColor: "text-gray-800",
        borderColor: "border-gray-300",
        buttonClass: "bg-gray-200 text-blue-600 hover:bg-gray-300",
      },
      {
        name: "Starter",
        price: "$49",
        priceSuffix: "/month",
        description: "Perfect for small businesses and growing pages.",
        features: [
          "All Free Trial features",
          "Unlimited AI responses",
          "Basic analytics dashboard",
          "Single Facebook Page",
          "Email support",
        ],
        buttonText: "Choose Starter",
        popular: true,
        bgColor: "bg-blue-600",
        textColor: "text-white",
        borderColor: "border-blue-700",
        buttonClass: "bg-white text-blue-600 hover:bg-blue-50",
      },
      {
        name: "Pro",
        price: "$99",
        priceSuffix: "/month",
        description:
          "For businesses needing advanced features and multiple pages.",
        features: [
          "All Starter features",
          "Customizable Knowledge Base",
          "Multi-Page Support (up to 5)",
          "Advanced analytics & reports",
          "Priority email support",
        ],
        buttonText: "Choose Pro",
        popular: false,
        bgColor: "bg-white",
        textColor: "text-gray-800",
        borderColor: "border-gray-300",
        buttonClass: "bg-blue-500 hover:bg-blue-600 text-white",
      },
      {
        name: "Enterprise",
        price: "Custom",
        description:
          "Tailored solutions for large organizations with custom needs.",
        features: [
          "All Pro features",
          "Unlimited Pages & Admins",
          "Dedicated account manager",
          "Custom integrations",
          "24/7 Phone Support",
        ],
        buttonText: "Contact Sales",
        popular: false,
        bgColor: "bg-white",
        textColor: "text-gray-800",
        borderColor: "border-gray-300",
        buttonClass: "bg-gray-700 hover:bg-gray-800 text-white",
      },
    ],
    yearly: [
      {
        name: "Free Trial",
        price: "Free",
        description: "Experience Reply Master AI for 7 days.",
        features: [
          "Auto-reply to comments",
          "Inbox message handling",
          "Negative feedback detection",
          "Real-time notifications",
          "Limited AI responses",
        ],
        buttonText: "Start Free Trial",
        popular: false,
        bgColor: "bg-white",
        textColor: "text-gray-800",
        borderColor: "border-gray-300",
        buttonClass: "bg-gray-200 text-blue-600 hover:bg-gray-300",
      },
      {
        name: "Starter",
        price: "$39",
        priceSuffix: "/month",
        description: "Billed annually. Perfect for small businesses.",
        features: [
          "All Free Trial features",
          "Unlimited AI responses",
          "Basic analytics dashboard",
          "Single Facebook Page",
          "Email support",
        ],
        buttonText: "Choose Starter",
        popular: true,
        bgColor: "bg-blue-600",
        textColor: "text-white",
        borderColor: "border-blue-700",
        buttonClass: "bg-white text-blue-600 hover:bg-blue-50",
      },
      {
        name: "Pro",
        price: "$79",
        priceSuffix: "/month",
        description: "Billed annually. For advanced features.",
        features: [
          "All Starter features",
          "Customizable Knowledge Base",
          "Multi-Page Support (up to 5)",
          "Advanced analytics & reports",
          "Priority email support",
        ],
        buttonText: "Choose Pro",
        popular: false,
        bgColor: "bg-white",
        textColor: "text-gray-800",
        borderColor: "border-gray-300",
        buttonClass: "bg-blue-500 hover:bg-blue-600 text-white",
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "Tailored solutions for large organizations.",
        features: [
          "All Pro features",
          "Unlimited Pages & Admins",
          "Dedicated account manager",
          "Custom integrations",
          "24/7 Phone Support",
        ],
        buttonText: "Contact Sales",
        popular: false,
        bgColor: "bg-white",
        textColor: "text-gray-800",
        borderColor: "border-gray-300",
        buttonClass: "bg-gray-700 hover:bg-gray-800 text-white",
      },
    ],
  };
  const currentPlans = plansData[billingCycle];

  return (
    <section
      id="pricing"
      className="py-16 bg-gradient-to-br from-gray-50 to-blue-50 animate-on-scroll"
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose the plan that's right for your business and start automating
          your Facebook engagement today.
        </p>
        <div className="flex justify-center mb-10">
          <div className="bg-white rounded-full p-1 flex space-x-1 shadow-md border border-gray-200">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${
                billingCycle === "monthly"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${
                billingCycle === "yearly"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Yearly{" "}
              <span className="text-xs bg-green-100 text-green-700 font-bold ml-1 px-2 py-0.5 rounded-full">
                (Save 20%)
              </span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {currentPlans.map((plan, index) => (
            <div
              key={index}
              className={`
                flex flex-col rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border
                ${plan.bgColor} ${plan.textColor} ${plan.borderColor}
                ${
                  plan.popular
                    ? "transform scale-105 ring-4 ring-yellow-400 z-10"
                    : "hover:-translate-y-2"
                }
                animate-on-scroll-child 
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-800 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center">
                  <Star size={14} className="mr-1 text-yellow-600" /> Most
                  Popular
                </div>
              )}
              <div className="p-6 lg:p-8 flex flex-col flex-grow">
                <h3
                  className={`text-2xl font-bold mb-3 ${
                    plan.popular ? "text-yellow-400" : "text-blue-600"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mb-6 h-16 text-sm ${
                    plan.popular ? "text-gray-100" : "text-gray-600"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span
                    className={`text-5xl font-extrabold ${
                      plan.popular ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.priceSuffix && (
                    <span
                      className={`text-lg ml-1 ${
                        plan.popular ? "text-gray-200" : "text-gray-500"
                      }`}
                    >
                      {plan.priceSuffix}
                    </span>
                  )}
                </div>
                <ul
                  className={`text-left space-y-3 mb-8 flex-grow text-sm ${
                    plan.popular ? "text-gray-100" : "text-gray-700"
                  }`}
                >
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start">
                      <CheckCircle
                        size={18}
                        className={`mr-2 mt-0.5 flex-shrink-0 ${
                          plan.popular ? "text-yellow-400" : "text-green-500"
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {/* --- START OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
                <Link
                  href={
                    plan.buttonText === "Contact Sales"
                      ? "/auth/signin"
                      : "/auth/signup"
                  }
                  className={`w-full text-center py-3 px-6 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 shadow-md hover:shadow-lg text-base ${plan.buttonClass}`}
                >
                  {plan.buttonText}
                </Link>
                {/* --- END OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default PricingSection;
