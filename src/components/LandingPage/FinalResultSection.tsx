"use client";

import React, { useState } from "react";
import { ChevronRight, ChevronLeft, ArrowLeft, ArrowRight } from "lucide-react";

export const FinalResultSection = () => {
  const [activeTab, setActiveTab] = useState("ecommerce");

  const sliderPosition = 50;

  const tabs = [
    { id: "ecommerce", label: "eCommerce Sellers" },
    { id: "photographers", label: "Photographers" },
    { id: "designers", label: "Designers" },
    { id: "influencers", label: "Influencers" },
  ];

  return (
    <section className="flex flex-col items-center justify-center py-24 px-4 relative w-full bg-[#FAFAFA]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Urbanist:wght@400;700;900&display=swap");
      `}</style>

      <div className="flex flex-col max-w-[1400px] w-full items-center gap-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white rounded-full border border-zinc-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
            <span className="font-medium text-base leading-normal tracking-normal text-zinc-800">
              Use Cases
            </span>
          </div>

          <h2 className="max-w-[1050px] mx-auto font-['Urbanist',sans-serif] font-black text-[#18181B] text-4xl md:text-5xl lg:text-[56px] leading-[1.1] tracking-wide uppercase text-center">
            Built for everyone who works
            <br className="hidden md:block" />
            with images
          </h2>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-1 p-1 bg-[#F3F4F6] rounded-full mt-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-2.5 rounded-full text-[14px] font-bold transition-all duration-200 font-['Urbanist',sans-serif] ${
                activeTab === tab.id
                  ? "bg-white text-zinc-900 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-700 hover:bg-zinc-200/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center justify-center gap-8 w-full mt-8 relative">
          <button className="hidden xl:flex items-center justify-center w-16 h-16 rounded-full bg-[#F3F4F6] hover:bg-zinc-200 text-zinc-500 transition-all shrink-0">
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-[900px] aspect-[16/11] rounded-[48px] border-[12px] border-white shadow-[0_30px_60px_-15px_rgba(255,182,193,0.5)] overflow-hidden cursor-default select-none bg-white">
            <img
              src="/frame-1000004314.png"
              alt="Normal"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />

            <div
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            >
              <img
                src="/frame-1000004314.png"
                alt="Retouched"
                className="absolute inset-0 w-full h-full object-cover brightness-[1.1] saturate-[0.9] blur-[0.8px]"
                draggable={false}
              />
              <div className="absolute inset-0 bg-white/10 mix-blend-overlay pointer-events-none" />
            </div>

            <div
              className="absolute top-0 bottom-0 z-20 pointer-events-none border-l-[2px]  border-[#FAFAFA4D]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex items-center justify-center">
                <div className="flex items-center justify-center text-indigo-600 gap-[2px]">
                  <ChevronLeft className="w-5 h-5" strokeWidth={3} />
                  <ChevronRight className="w-5 h-5" strokeWidth={3} />
                </div>
              </div>
            </div>
          </div>

          <button className="hidden xl:flex items-center justify-center w-16 h-16 rounded-full bg-white hover:bg-zinc-50 text-zinc-900 shadow-lg border border-zinc-50 transition-all shrink-0">
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};
