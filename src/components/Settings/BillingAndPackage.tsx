"use client";

import { Card, CardContent } from "../Ui/card";
import { Button } from "../Ui/button";
import { Tabs, TabsList, TabsTrigger } from "../Ui/tabs";
import { Badge } from "../Ui/badge";
import { CheckIcon, ChevronRightIcon, StarIcon } from "lucide-react";
import { useState } from "react";

const billingData = {
  icon: "/payments.svg",
  title: "Billing History",
  subtitle: "View All Invoices",
};

const pricingPlans = [
  {
    name: "FREE Try Photo360.ai",
    price: 0,
    isActive: false,
    period: "forever",
    description: "No credit card required",
    buttonText: "Try for Free",
    buttonVariant: "outline" as const,
    features: [
      { icon: "/edit-1.svg", text: "3 images / day" },
      { icon: "/texture-2.svg", text: "Standard background removal" },
      { icon: "/wand-stars-1.svg", text: "Basic image enhancement" },
      { icon: "/open-in-full-1.svg", text: "2× image upscaling" },
      { icon: "/imagesmode.svg", text: "JPG export" },
      { icon: "/cloud.svg", text: "Watermark included", unavailable: true },
      { icon: "/storefront.svg", text: "No commercial use", unavailable: true },
      {
        icon: "/photo-library.svg",
        text: "No batch processing",
        unavailable: true,
      },
    ],
  },
  {
    name: "CREATOR",
    price: 15,
    period: "month",
    isActive: false,
    yearlyPrice: 144,
    yearlyDiscount: "20%",
    description: "For freelancers & content creators",
    buttonText: "Start Creator Plan",
    buttonVariant: "default" as const,
    isPopular: true,
    features: [
      { icon: "/edit.svg", text: "300 images / month" },
      { icon: "/open-in-full-1.svg", text: "No watermark" },
      { icon: "/texture-1.svg", text: "Advanced background removal" },
      { icon: "/wand-stars.svg", text: "HD image enhancement" },
      { icon: "/open-in-full.svg", text: "4× image upscaling" },
      { icon: "/imagesmode.svg", text: "JPG & PNG export" },
      { icon: "/storefront.svg", text: "Commercial usage" },
      { icon: "/photo-library.svg", text: "Batch edit (up to 10 images)" },
      { icon: "/readiness-score-1.svg", text: "Standard processing speed" },
    ],
  },
  {
    name: "PRO",
    price: 29,
    period: "month",
    isActive: true,
    expiryText: "Expires on Dec 1, 2025 at 6:00 AM",
    yearlyPrice: 276,
    description: "For power users & online sellers",
    buttonText: "Upgrade to Pro",
    buttonVariant: "default" as const,
    features: [
      { icon: "/edit.svg", text: "1,500 images / month" },
      { icon: "/texture-1.svg", text: "Unlimited background removal" },
      { icon: "/wand-stars.svg", text: "Advanced enhancement tools" },
      { icon: "/open-in-full.svg", text: "4× image upscaling" },
      {
        icon: "/photo-library.svg",
        text: "Batch processing (up to 50 images)",
      },
      { icon: "/readiness-score-1.svg", text: "Priority processing queue" },
      { icon: "/texture-2.svg", text: "Transparent background presets" },
      { icon: "/storefront.svg", text: "Commercial usage" },
      { icon: "/cloud-1.svg", text: "10GB cloud storage" },
    ],
  },
  {
    name: "BUSINESS",
    price: 79,
    isActive: false,
    period: "month",
    yearlyPrice: 756,
    description: "For teams & agencies",
    buttonText: "Get Business Plan",
    buttonVariant: "default" as const,
    features: [
      { icon: "/edit.svg", text: "5,000 images / month" },
      { icon: "/photo-library-1.svg", text: "Unlimited batch processing" },
      { icon: "/groups.svg", text: "Team access (up to 5 users)" },
      { icon: "/texture.svg", text: "Brand templates & presets" },
      { icon: "/readiness-score.svg", text: "Dedicated processing queue" },
      { icon: "/support-agent.svg", text: "API access (5,000 credits/month)" },
      { icon: "/cloud-2.svg", text: "50GB cloud storage" },
      { icon: "/storefront.svg", text: "Commercial & resale rights" },
      { icon: "/readiness-score-1.svg", text: "Priority support (SLA-based)" },
    ],
  },
];

const currentStorage = {
  icon: "/cloud-3.svg",
  size: "5 GB",
  label: "Current Storage",
  expiryText: "Expires on Dec 1, 2025 at 6:00 AM",
  price: 9,
  period: "month",
};

export const BillingAndPackage = () => {
  const [sliderValue, setSliderValue] = useState(50);
  const storageOptions = [
    { label: "100 MB", value: 0 },
    { label: "1 GB", value: 25 },
    { label: "5 GB", value: 50 },
    { label: "10 GB", value: 75 },
    { label: "20 GB", value: 100 },
  ];
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">(
    "monthly",
  );
  return (
    <section className="flex flex-col items-center justify-center gap-8 md:gap-14 px-4 sm:px-6 md:px-10 py-16 md:py-32 flex-1 bg-[#ffffff3d] rounded-2xl w-full">
      <Card className="max-w-[1200px] w-full bg-[#00000008] border-none rounded-3xl">
        <CardContent className="flex items-center justify-between p-6 md:p-8">
          <div className="flex items-center gap-3 flex-1">
            <div className="inline-flex items-center gap-2.5 p-3 bg-[#4c95b233] rounded-full">
              <img
                className="flex-shrink-0 w-6 h-6"
                alt="Payments"
                src={billingData.icon}
              />
            </div>
            <div className="flex flex-col items-start gap-0.5 flex-1">
              <h3 className="font-black text-[#011c28] text-base md:text-lg">
                {billingData.title}
              </h3>
              <p className="font-medium text-zinc-600 text-xs md:text-sm">
                {billingData.subtitle}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="p-2 bg-[#0000000d] rounded-full"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </Button>
        </CardContent>
      </Card>

      <div className="flex flex-col max-w-[1200px] items-start gap-10 md:gap-14 w-full">
        <div className="flex flex-col items-start gap-6 flex w-full">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
            <h2 className="font-black text-zinc-800 text-xl md:text-2xl">
              My Package
            </h2>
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-6 w-full">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative flex flex-col h-auto min-h-[580px] lg:h-[614px] items-start gap-6 p-6 md:p-10 rounded-2xl bg-[linear-gradient(224deg,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0.8)_37%)] ${
                  plan.isActive
                    ? "border-2 border-green-400"
                    : "border border-[#0000000d]"
                }`}
              >
                <CardContent className="flex flex-col gap-6 p-0 w-full h-full">
                  <div className="flex flex-col gap-4 w-full">
                    <h3 className="font-black text-zinc-800 text-xl md:text-2xl">
                      {plan.name}
                    </h3>
                    <div className="flex items-center gap-3 w-full">
                      <div className="inline-flex items-baseline gap-1">
                        <span className="font-bold text-zinc-800 text-lg md:text-xl">
                          $
                        </span>
                        <span className="font-black text-zinc-800 text-4xl md:text-5xl">
                          {plan.price}
                        </span>
                      </div>
                      <p className="text-zinc-600 text-xs md:text-sm">
                        per user /<br />
                        {plan.period}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 w-full">
                    <p
                      className={`text-sm ${plan.expiryText ? "text-[#0043fc] font-semibold" : "text-zinc-600"}`}
                    >
                      {plan.expiryText || plan.description}
                    </p>
                    {plan.isActive ? (
                      <button className="w-full h-[58px] bg-gradient-to-b from-[#333] to-black text-white font-black text-[15px] rounded-2xl shadow-lg hover:opacity-90 transition-all">
                        Renew Package
                      </button>
                    ) : (
                      <Button
                        variant={plan.buttonVariant}
                        className={`w-full h-[58px] rounded-2xl font-bold text-[15px] ${
                          plan.buttonVariant === "default"
                            ? "bg-[#F3F4F6] text-zinc-900 hover:bg-gray-200"
                            : ""
                        }`}
                      >
                        {plan.buttonText}
                      </Button>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 w-full mt-auto">
                    <p className="text-xs md:text-sm font-semibold text-zinc-800 uppercase">
                      Includes
                    </p>
                    <div className="flex flex-col gap-3 w-full">
                      {plan.features.map((feature, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-start gap-2 w-full"
                        >
                          <img
                            className="flex-shrink-0 mt-1 w-4 h-4"
                            alt="feature"
                            src={feature.icon}
                          />
                          <p className="text-zinc-600 text-xs md:text-sm leading-snug">
                            {feature.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>

                {plan.isActive && (
                  <Badge className="absolute top-4 right-4 bg-green-200 text-green-950 rounded-full py-1 pl-1 pr-3 border-none flex items-center gap-1">
                    <div className="p-1 bg-green-600 rounded-full">
                      <CheckIcon className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-[10px] md:text-xs font-bold uppercase">
                      ACTIVE
                    </span>
                  </Badge>
                )}
                {plan.isPopular && (
                  <Badge className="absolute top-4 right-4 bg-transparent border border-[#d4ab8e33] text-zinc-600 rounded-full py-1 pl-1 pr-3 flex items-center gap-1">
                    <div className="p-1 bg-amber-500 rounded-full">
                      <StarIcon className="w-3 h-3 text-white fill-white" />
                    </div>
                    <span className="text-[10px] md:text-xs font-bold uppercase">
                      POPULAR
                    </span>
                  </Badge>
                )}
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 w-full">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
            <h2 className="font-black text-zinc-800 text-xl md:text-2xl">
              Storage Add-Ons
            </h2>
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
          </div>

          <Card className="w-full bg-[#00000008] rounded-2xl border border-[#0000000d]">
            <CardContent className="p-6 md:p-12 flex flex-col gap-10">
              <div className="w-full flex flex-col relative pb-8">
                <div className="relative w-full h-10 md:h-14 flex items-center">
                  <div
                    className="absolute w-full h-full bg-gradient-to-r from-transparent via-purple-200 to-purple-600 rounded-r-full opacity-30"
                    style={{
                      clipPath: "polygon(0 42%, 100% 12%, 100% 88%, 0 58%)",
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={25}
                    value={sliderValue}
                    onChange={(e) => setSliderValue(Number(e.target.value))}
                    className="absolute w-full h-full opacity-0 cursor-pointer z-20"
                  />
                  <div
                    className="absolute h-6 w-6 md:h-8 md:w-8 bg-purple-600 rounded-full border-4 border-white shadow-xl z-30 pointer-events-none transition-all"
                    style={{ left: `calc(${sliderValue}% - 12px)` }}
                  />
                </div>
                <div className="relative w-full mt-4 h-6">
                  {storageOptions.map((opt) => (
                    <div
                      key={opt.value}
                      className="absolute top-0 -translate-x-1/2 flex flex-col items-center cursor-pointer"
                      style={{ left: `${opt.value}%` }}
                      onClick={() => setSliderValue(opt.value)}
                    >
                      <div
                        className={`w-[1.5px] mb-2 transition-all ${opt.value === sliderValue ? "h-3 md:h-4 bg-blue-600" : "h-2 bg-gray-300"}`}
                      />
                      <span
                        className={`text-[10px] md:text-sm font-bold transition-all ${opt.value === sliderValue ? "text-blue-600" : "text-gray-400"}`}
                      >
                        {opt.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 w-full">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white rounded-full">
                    <img
                      className="w-6 h-6"
                      alt="Cloud"
                      src={currentStorage.icon}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-black text-[#011c28] text-base md:text-lg">
                      {currentStorage.size}
                    </h3>
                    <div className="flex flex-wrap gap-2 md:gap-4">
                      <p className="text-zinc-600 text-xs md:text-sm">
                        {currentStorage.label}
                      </p>
                      <p className="text-[#0043fc] text-xs md:text-sm font-medium">
                        {currentStorage.expiryText}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row items-center justify-between w-full lg:w-auto gap-4 md:gap-8 border-t lg:border-none pt-6 lg:pt-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg md:text-xl">$</span>
                    <span className="font-black text-3xl md:text-5xl text-zinc-800">
                      {currentStorage.price}
                    </span>
                    <span className="text-xs text-zinc-600">
                      /{currentStorage.period}
                    </span>
                  </div>
                  <Button className="h-12 px-6 bg-black text-white rounded-xl font-semibold text-sm shadow-inner">
                    Renew Package
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
