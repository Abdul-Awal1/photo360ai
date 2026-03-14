"use client";

import React, { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent } from "../Ui/card";

export const IntroductionSection = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setTimeout(() => setIsUploading(false), 2000);
    }
  };

  const handleClick = () => fileInputRef.current?.click();

  const sliderImages = [
    { src: "/Background_Remove.png", label: "Background Remove" },
    { src: "/Image_Upscaling.png", label: "Image Upscaling" },
    { src: "/Background_Remove2.png", label: "Background Remove" },
    { src: "/Image_Upscaling2.jpg", label: "Image Upscaling" },
    { src: "/Image_Enhancement.png", label: "Image Enhancement" },
  ];

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-start overflow-hidden bg-[linear-gradient(180deg,#4f46e5_0%,#9333ea_40%,#e9d5ff_80%,#ffffff_100%)] pt-28">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",

          maskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 70%, transparent)",
        }}
      />

      <div className="relative z-20 flex flex-col items-center text-center px-4 mb-0">
        <h1
          className="text-white text-[52px] md:text-[76px] font-black tracking-tight leading-[1.1] uppercase [font-family:'Urbanist',sans-serif]"
          style={{
            WebkitFontSmoothing: "antialiased",
            textRendering: "optimizeLegibility",
          }}
        >
          Transform Your Photos <br /> With AI Precision
        </h1>
        <p className="text-white text-[16px] font-medium tracking-wide mt-5 opacity-90">
          Remove backgrounds, Enhance, or Upscale in seconds
        </p>
      </div>

      <div
        className="
                      order-3
                      relative mt-12 mb-24
                      md:mb-0
                      md:absolute md:top-[55%] md:-translate-y-1/2
                      w-full overflow-hidden pointer-events-none z-0
                      "
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex w-[200%] gap-8 animate-scroll whitespace-nowrap px-4">
          {[...sliderImages, ...sliderImages, ...sliderImages].map(
            (item, index) => (
              <div
                key={index}
                className="relative w-[270px] h-[240px] rounded-[24px] overflow-hidden bg-white flex-shrink-0 flex flex-col p-2 shadow-lg"
              >
                <div className="w-full h-[85%] rounded-[18px] overflow-hidden bg-slate-50">
                  <img
                    src={item.src}
                    alt={item.label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2 mt-3 px-2">
                  <div className="w-2 h-2 rounded-full bg-[#3b82f6]" />
                  <span className="text-black text-[12px] font-bold tracking-tight uppercase">
                    {item.label}
                  </span>
                </div>
              </div>
            ),
          )}
        </div>
      </div>

      <div className="relative z-30 w-full max-w-[680px] px-6 mt-8 order-2">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] bg-white opacity-50 blur-[80px] -z-10 rounded-full" />

        <Card className="w-full p-3 bg-white rounded-[50px] border-0 shadow-[0px_30px_80px_-10px_rgba(0,0,0,0.12)]">
          <CardContent className="flex flex-col items-center justify-center py-16 bg-[#F8FAFC] rounded-[42px] border-[2px] border-dashed border-[#cbd5e1]">
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />

            <div
              className="flex items-center justify-center w-[76px] h-[76px] bg-white rounded-full shadow-sm cursor-pointer hover:scale-105 transition-all mb-6 border border-slate-100"
              onClick={handleClick}
            >
              {isUploading ? (
                <Loader2 className="w-8 h-8 text-[#4f46e5] animate-spin" />
              ) : (
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              )}
            </div>

            <div className="flex flex-col items-center text-center gap-1">
              <h2
                onClick={handleClick}
                className="cursor-pointer text-[42px] font-[900] bg-gradient-to-r from-[#e879f9] via-[#a855f7] to-[#3b82f6] bg-clip-text text-transparent tracking-tight leading-none [font-family:'Urbanist',sans-serif]"
              >
                {isUploading ? "Uploading..." : "Upload Image"}
              </h2>

              <div className="flex flex-col items-center gap-1 mt-2">
                <p className="text-[#64748b] font-bold text-[16px]">
                  or drop a file,
                </p>
                <p className="text-[#94a3b8] text-[14px] font-medium">
                  paste image or{" "}
                  <span className="underline cursor-pointer text-[#475569] font-bold hover:text-[#3b82f6] transition-colors">
                    URL
                  </span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
