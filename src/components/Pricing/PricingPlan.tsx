"use client";

import React, { useState } from "react";
import { StarIcon } from "lucide-react";
import { Button } from "../Ui/button";
import { Badge } from "../Ui/badge";
import { Card, CardContent } from "../Ui/card";

interface PricingFeature {
  icon: string;
  text: string;
}

interface PricingPlan {
  name: string;
  price: string | null;
  originalPrice?: string;
  period?: string;
  customPricing?: { label: string; value: string };
  description: string;
  buttonText: string;
  buttonVariant: "outline" | "gradient";
  isPopular?: boolean;
  features: PricingFeature[];
}

const PRICING_PLANS: PricingPlan[] = [
  {
    name: "FREE",
    price: "0",
    period: "No credit card",
    description: "Try Photo360.ai",
    buttonText: "Try for Free",
    buttonVariant: "outline",
    features: [
      { icon: "/edit-1.svg", text: "3 images / day" },
      { icon: "/wand-stars.svg", text: "Standard background removal" },
      { icon: "/texture-2.svg", text: "Basic image enhancement" },
      { icon: "/open-in-full.svg", text: "2× image upscaling" },
      { icon: "/imagesmode.svg", text: "JPG export" },
      { icon: "/cloud-4.svg", text: "Watermark included" },
      { icon: "/storefront.svg", text: "No commercial use" },
      { icon: "/photo-library.svg", text: "No batch processing" },
    ],
  },
  {
    name: "CREATOR",
    price: "15",
    originalPrice: "$144 / year",
    period: "per month",
    description: "For freelancers & content creators",
    buttonText: "Start Creator Plan",
    buttonVariant: "gradient",
    isPopular: true,
    features: [
      { icon: "/add-4.svg", text: "300 images / month" },
      { icon: "/edit.svg", text: "No watermark" },
      { icon: "/wand-stars-1.svg", text: "Advanced background removal" },
      { icon: "/texture.svg", text: "HD image enhancement" },
      { icon: "/open-in-full-1.svg", text: "4× image upscaling" },
      { icon: "/imagesmode.svg", text: "JPG & PNG export" },
      { icon: "/storefront.svg", text: "Commercial usage" },
      { icon: "/photo-library.svg", text: "Batch edit (up to 10 images)" },
      { icon: "/readiness-score.svg", text: "Standard processing speed" },
    ],
  },
  {
    name: "PRO",
    price: "29",
    originalPrice: "$276 / year",
    period: "per month",
    description: "For power users & online sellers",
    buttonText: "Upgrade to Pro",
    buttonVariant: "outline",
    features: [
      { icon: "/add-6.svg", text: "1,500 images / month" },
      { icon: "/photo-library-1.svg", text: "Unlimited background removal" },
      { icon: "/groups.svg", text: "Advanced enhancement tools" },
      { icon: "/texture-1.svg", text: "4× image upscaling" },
      {
        icon: "/readiness-score-1.svg",
        text: "Batch processing (up to 50 images)",
      },
      { icon: "/support-agent.svg", text: "Priority processing queue" },
      { icon: "/sdk-1.svg", text: "Transparent background presets" },
      { icon: "/cloud-3.svg", text: "Commercial usage" },
      { icon: "/cloud-2.svg", text: "10GB cloud storage" },
    ],
  },
  {
    name: "BUSINESS",
    price: "79",
    originalPrice: "$756 / year",
    period: "per month",
    description: "For teams & agencies",
    buttonText: "Get Business Plan",
    buttonVariant: "outline",
    features: [
      { icon: "/add-5.svg", text: "5,000 images / month" },
      { icon: "/network-intel-node.svg", text: "Unlimited batch processing" },
      { icon: "/cloud.svg", text: "Team access (up to 5 users)" },
      { icon: "/sdk.svg", text: "Brand templates & presets" },
      { icon: "/flowchart.svg", text: "API access (5,000 credits/month)" },
      { icon: "/readiness-score.svg", text: "Dedicated processing queue" },
      { icon: "/support-agent.svg", text: "50GB cloud storage" },
      { icon: "/storefront.svg", text: "Commercial & resale rights" },
      { icon: "/cloud-1.svg", text: "Priority support (SLA-based)" },
    ],
  },
];

const PricingPlan: React.FC = () => {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">(
    "monthly",
  );

  return (
    <section className="flex flex-col items-center justify-center gap-12 py-20 px-4 w-full bg-white">
      <header className="flex flex-col items-center justify-center gap-6 text-center">
        <h1 className="[font-family:'Urbanist',Helvetica] font-black text-zinc-900 text-5xl md:text-[56px] tracking-tight leading-[1.1]">
          Predictable Pricing
          <br />
          Scalable Plans
        </h1>

        <div className="flex items-center p-1 bg-[#F3F4F6] rounded-[15px] w-fit">
          {/* Monthly Button */}
          <button
            className={`px-8 py-2.5 rounded-[14px] text-[16px] font-bold transition-all duration-200 ${
              billingPeriod === "monthly"
                ? "bg-white text-[#4633ff] shadow-sm"
                : "text-zinc-900 hover:text-zinc-600"
            }`}
            onClick={() => setBillingPeriod("monthly")}
          >
            Monthly
          </button>

          {/* Yearly Button with 20% Badge */}
          <button
            className={`flex items-center gap-2 px-6 py-2.5 rounded-[14px] text-[16px] font-bold transition-all duration-200 ${
              billingPeriod === "yearly"
                ? "bg-white text-[#4633ff] shadow-sm"
                : "text-zinc-900 hover:text-zinc-600"
            }`}
            onClick={() => setBillingPeriod("yearly")}
          >
            Yearly
            <span className="bg-[#4633ff] text-white text-[13px] font-bold px-3 py-1 rounded-full leading-none flex items-center justify-center">
              20%
            </span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full max-w-[1440px] px-4">
        {PRICING_PLANS.map((plan, index) => (
          <Card
            key={index}
            className={`flex flex-col relative rounded-[32px] bg-white transition-all duration-300
              ${
                plan.isPopular
                  ? "border-2 border-indigo-500/10 shadow-xl shadow-indigo-500/5 z-10 "
                  : "border border-gray-100 shadow-sm hover:shadow-md"
              }
            `}
          >
            <CardContent className="flex flex-col p-8 h-full">
              <div className="flex flex-col gap-1">
                {plan.isPopular && (
                  <div className="absolute top-6 right-6 flex items-center gap-1 px-3 py-1 bg-white border border-[#FDB241]/30 rounded-full shadow-sm cursor-pointer">
                    <div className="bg-[#FDB241] rounded-full p-0.5 ">
                      <StarIcon className="w-3 h-3 text-white fill-current" />
                    </div>
                    <span className="text-[11px] font-bold text-gray-700 uppercase tracking-wide ">
                      POPULAR
                    </span>
                  </div>
                )}

                <h2 className="[font-family:'Urbanist',Helvetica] font-bold text-zinc-900 text-2xl">
                  {plan.name}
                </h2>

                <div className="mt-4 mb-2 min-h-[70px] flex items-center gap-1.5">
                  {plan.price !== null ? (
                    <>
                      {/* Current Price Portion */}
                      <div className="flex items-start">
                        <span className="text-zinc-900 text-[32px] font-bold leading-none mt-2 mr-0.5">
                          $
                        </span>
                        <span className="[font-family:'Urbanist',Helvetica] font-black text-zinc-900 text-[64px] leading-none tracking-tighter">
                          {plan.price}
                        </span>
                      </div>

                      {/* Strikethrough Price (Figma Style) */}
                      {plan.originalPrice && (
                        <span className="text-zinc-300 text-[32px] font-bold line-through decoration-zinc-300/60">
                          {plan.originalPrice.split(" ")[0]}
                        </span>
                      )}

                      {/* Period Text */}
                      <div className="flex flex-col ml-1 self-center">
                        <span className="text-zinc-500 text-[13px] font-medium leading-[1.2] whitespace-pre-line">
                          per user / {"\n"} month
                        </span>
                      </div>
                    </>
                  ) : (
                    /* Custom Pricing (Business Plan er jonno) */
                    <div className="flex flex-col items-start pt-1">
                      <p className="text-zinc-500 text-[15px] font-medium leading-tight mb-1">
                        {plan.customPricing?.label}
                      </p>
                      <p className="[font-family:'Urbanist',Helvetica] font-bold text-zinc-900 text-[40px] leading-none tracking-tight">
                        {plan.customPricing?.value}
                      </p>
                    </div>
                  )}
                </div>

                <p className="text-zinc-500 text-sm mb-6">{plan.description}</p>
              </div>

              <div className="mb-8 w-full">
                {plan.buttonVariant === "gradient" ? (
                  <div className="relative w-full group">
                    <div className="absolute top-4 left-0 w-full h-full rounded-xl bg-[linear-gradient(135deg,#f77dff_0%,#4633ff_100%)] blur-[20px] opacity-40 transition-all duration-300 group-hover:opacity-60 group-hover:blur-[25px]" />

                    <button className="relative w-full h-[52px] rounded-xl bg-[linear-gradient(135deg,#f77dff_0%,#4633ff_100%)] text-white font-bold text-sm shadow-sm transition-all duration-300 transform group-hover:scale-[1.02] active:scale-[0.98]">
                      {plan.buttonText}
                    </button>
                  </div>
                ) : (
                  <button className="w-full h-[52px] rounded-xl bg-[#F3F4F6] text-zinc-900 font-bold text-sm hover:bg-[#E5E7EB] transition-colors">
                    {plan.buttonText}
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-zinc-900 text-sm font-bold">Includes</p>
                <ul className="flex flex-col gap-3.5">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <img
                        src={feature.icon}
                        alt=""
                        className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-60"
                      />
                      <span className="text-zinc-600 text-[13px] font-medium leading-tight">
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default PricingPlan;
