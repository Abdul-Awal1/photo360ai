"use client";

import React, { useRef, useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { ChevronRightIcon } from "lucide-react";
import { Badge } from "../Ui/badge";
import { Card, CardContent } from "../Ui/card";
import { Button } from "../Ui/button";

export default function IntroductionSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // ১. ফুল স্ক্রিন ওভারলের জন্য স্টেট
  const [isDraggingOverWindow, setIsDraggingOverWindow] = useState(false);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement> | { target: { files: File[] } },
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setPreviewImage(URL.createObjectURL(file));
      setTimeout(() => setIsUploading(false), 2000);
    }
  };

  // ২. ইমেজ পেস্ট (Ctrl + V) ফাংশনালিটি
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (items) {
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf("image") !== -1) {
            const blob = items[i].getAsFile();
            if (blob) {
              const file = new File([blob], "pasted-image.png", {
                type: blob.type,
              });
              handleFileChange({ target: { files: [file] } } as any);
            }
          }
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  const handleClick = () => fileInputRef.current?.click();

  // ৩. উইন্ডো লেভেলে ড্র্যাগ হ্যান্ডলার্স
  const handleWindowDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOverWindow(true);
  };

  const handleWindowDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOverWindow(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFileChange({ target: { files: [file] } } as any);
    }
  };

  const sliderImages = [
    { src: "/Background_Remove.png", label: "Background Remove" },
    { src: "/Image_Upscaling.png", label: "Image Upscaling" },
    { src: "/Background_Remove2.png", label: "Image Enhancement" },
    { src: "/Image_Upscaling2.jpg", label: "Background Remove" },
    { src: "/Image_Enhancement.png", label: "Image Enhancement" },
  ];

  const featureCards = [
    {
      title: "Image Enhancement",
      subtitle: "Enhance in one click",
      beforeImage: "/enhancement-area-9.png",
      afterImage: "/enhancement-area-9.png",
      type: "enhancement",
    },
    {
      title: "Background Removal",
      subtitle: "Transparent background",
      beforeImage: "/enhancement-area-3.png",
      afterImage: "/enhancement-area-3.png",
      type: "bg-removal",
    },
    {
      title: "Upscaling",
      subtitle: "High-quality upscaling",
      beforeImage: "/enhancement-area-6.png",
      afterImage: "/enhancement-area-6.png",
      type: "upscaling",
    },
  ];

  return (
    <>
      {/* ৪. ফুল স্ক্রিন ড্র্যাগ ওভারলে (প্রোজেক্ট কালার থিম অনুযায়ী) */}
      {isDraggingOverWindow && (
        <div
          onDragOver={handleWindowDragOver}
          onDragLeave={() => setIsDraggingOverWindow(false)}
          onDrop={handleWindowDrop}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center backdrop-blur-md transition-all duration-300"
          style={{
            background:
              "linear-gradient(to bottom, rgba(70, 51, 255, 0.85), rgba(208, 99, 252, 0.85))",
          }}
        >
          {/* পালসিং কর্নার ডিজাইন */}
          <div className="absolute top-12 left-12 w-24 h-24 border-t-[10px] border-l-[10px] border-white/90 rounded-tl-[40px] animate-pulse" />
          <div className="absolute top-12 right-12 w-24 h-24 border-t-[10px] border-r-[10px] border-white/90 rounded-tr-[40px] animate-pulse" />
          <div className="absolute bottom-12 left-12 w-24 h-24 border-b-[10px] border-l-[10px] border-white/90 rounded-bl-[40px] animate-pulse" />
          <div className="absolute bottom-12 right-12 w-24 h-24 border-b-[10px] border-r-[10px] border-white/90 rounded-br-[40px] animate-pulse" />

          <div className="relative flex flex-col items-center pointer-events-none gap-6">
            <div className="p-8 bg-white/20 rounded-full border border-white/30 shadow-2xl animate-bounce">
              <svg
                width="60"
                height="60"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>

            <h2 className="text-white text-5xl md:text-8xl font-black uppercase tracking-tight text-center leading-[0.9]">
              Drop image <br /> anywhere
            </h2>
          </div>
        </div>
      )}

      {/* ৫. মেইন সেকশন */}
      <section onDragOver={handleWindowDragOver}>
        <div className="relative w-full h-auto bg-gradient-to-b from-[#4633ff] via-[#d063fc] to-[#f3e8ff] overflow-hidden flex flex-col items-center justify-center pt-24 pb-28">
          {/* 1. BACKGROUND GRID OVERLAY */}
          <div
            className="absolute inset-0 z-0 pointer-events-none opacity-60"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse 100% 100% at 50% 30%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 100% 100% at 50% 30%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
            }}
          />

          {/* 4. MAIN CONTENT (Moved to top for mobile flow) */}
          <div className="relative z-30 flex flex-col items-center justify-center w-full max-w-[1400px] px-6">
            <div className="text-center text-white mb-10 max-w-[900px] mx-auto">
              <h1 className="text-[42px] md:text-[64px] font-[900] uppercase leading-tight tracking-[0em] [font-family:'Urbanist',sans-serif]">
                Transform Your Photos <br className="hidden md:block" /> With AI
                Precision
              </h1>
              <p className="mt-4 text-[16px] md:text-[18px] font-semibold text-white/90 [font-family:'Poppins',sans-serif]">
                Remove backgrounds, Enhance, or Upscale in seconds
              </p>
            </div>

            {/* Upload Card */}
            <div
              onClick={handleClick}
              onDragEnter={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragOver={(e) => e.preventDefault()}
              onDragLeave={(e) => {
                e.preventDefault();
                setIsDragging(false);
              }}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files[0];
                if (file && file.type.startsWith("image/")) {
                  handleFileChange({ target: { files: [file] } });
                }
              }}
              className="w-full max-w-[550px] h-[300px] bg-white rounded-[40px] p-2 shadow-2xl cursor-pointer"
            >
              <div
                className={`w-full h-full bg-[#f1f5f9] rounded-[32px] border-2 border-dashed border-[#668fff]/40 flex flex-col items-center justify-center relative overflow-hidden transition-all
                ${isDragging ? "bg-[#e0e7ff] border-[#4633ff] animate-pulse" : "hover:bg-slate-100/80"}`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileChange}
                />

                {previewImage && !isUploading && (
                  <img
                    src={previewImage}
                    alt="preview"
                    className="absolute inset-0 w-full h-full object-contain rounded-[32px] pointer-events-none"
                  />
                )}

                <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 hover:scale-105 active:scale-95 transition-all text-[#0043FC]">
                  {isUploading ? (
                    <Loader2 className="w-8 h-8 text-[#a855f7] animate-spin" />
                  ) : (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  )}
                </button>

                <h2 className="text-[32px] font-black bg-clip-text text-transparent bg-gradient-to-r from-[#f77dff] to-[#4633ff] tracking-tight mb-2">
                  {isUploading ? "Uploading..." : "Upload Image"}
                </h2>

                <p className="text-[#52525b] font-bold text-[16px] mb-1">
                  or drop a file,
                </p>
                <p className="text-[#52525b] text-[14px]">
                  paste image or{" "}
                  <span className="underline font-bold cursor-pointer hover:text-[#4633ff] transition-colors">
                    URL
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* 2 & 3. SLIDER AND MASK CONTAINER */}
          <div className="relative md:absolute mt-16 md:mt-0 md:top-[60%] md:-translate-y-1/2 w-full flex items-center justify-center pointer-events-none z-10 md:pt-16">
            {/* INFINITE SCROLLING SLIDER */}
            <div className="w-full overflow-hidden">
              <div className="flex w-max gap-6 animate-scroll-left px-4">
                {[
                  ...sliderImages,
                  ...sliderImages,
                  ...sliderImages,
                  ...sliderImages,
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="w-[216px] bg-white/30 backdrop-blur-md rounded-[16px] p-2 flex flex-col gap-2 shrink-0 border border-white/20 shadow-lg pointer-events-auto"
                  >
                    <div className="w-full h-[160px] relative rounded-[8px] overflow-hidden bg-slate-200">
                      <img
                        src={item.src}
                        alt={item.label}
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/60 rounded-full w-max">
                      <div className="w-2 h-2 rounded-full bg-[#0043fc]" />
                      <span className="text-[13px] font-medium text-slate-800 tracking-tight">
                        {item.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FIGMA'S EXACT FADE / BLUR MASK (Hidden on Mobile) */}
            <div
              className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1500px] h-[460px] pointer-events-none z-20"
              style={{
                background:
                  "radial-gradient(ellipse 750px 400px at center, rgba(197,99,240,0.9) 0%, rgba(197,99,240,0.7) 45%, rgba(197,99,240,0.45) 65%, rgba(197,99,240,0) 85%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 40%, black 80%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 40%, black 80%, transparent 100%)",
              }}
            />
          </div>
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes scroll-left {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-scroll-left {
                animation: scroll-left 40s linear infinite;
              }
            `,
          }}
        />
      </section>

      <section className="relative flex items-start justify-center pt-20 pb-16 px-6 md:px-16 w-full bg-white overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-[500px] pointer-events-none z-0"
          style={{
            background:
              "linear-gradient(180deg, #f3e8ff 0%, rgba(243, 232, 255, 0.5) 50%, rgba(255, 255, 255, 1) 100%)",
          }}
        />

        <div className="relative z-10 flex flex-col max-w-[1400px] items-center justify-center gap-8 flex-1 w-full">
          <header className="flex flex-col items-center gap-6 w-full max-w-[900px]">
            <Badge className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-black/[0.06] shadow-none hover:bg-white/10 transition-all duration-300 group">
              <div className="w-2 h-2 bg-[#4633ff] rounded-full" />

              <span className="font-poppins font-medium text-black text-[16px] leading-none tracking-tight whitespace-nowrap">
                Highlighted
              </span>
            </Badge>

            <div className="flex flex-col items-center gap-4 w-full">
              <h2 className="text-zinc-900 text-4xl md:text-[56px] font-[900] text-center tracking-tight leading-[1.1] font-urbanist uppercase">
                PERFECT PHOTOS. <br className="md:hidden" /> ZERO EFFORT.
              </h2>

              <p className="max-w-[800px] text-zinc-600 text-base md:text-[18px] text-center leading-relaxed font-poppins">
                Whether you&apos;re a photographer, eCommerce seller, or content
                creator, Photo360 AI gives you professional-level image quality
                in one click. No Photoshop skills, no time wasted — just perfect
                photos, instantly.
              </p>
            </div>
          </header>

          <div className="flex flex-col md:flex-row items-center gap-6 w-full">
            {featureCards.map((card, index) => (
              <Card
                key={index}
                className="flex flex-col items-start p-2 w-full md:flex-1 bg-[#ffffff4c] rounded-[40px] border-0 shadow-sm"
              >
                <CardContent className="flex flex-col items-start w-full p-0 bg-white rounded-[32px] overflow-hidden relative">
                  <div className="relative w-full h-64 rounded-[32px_32px_0px_0px] overflow-hidden group">
                    {/* === CARD 1: IMAGE ENHANCEMENT === */}
                    {card.type === "enhancement" && (
                      <>
                        <img
                          src={card.beforeImage}
                          alt="Blurry Source"
                          className="absolute top-0 left-0 w-full h-full object-cover blur-[0.5px] scale-105"
                        />
                        <div
                          className="absolute top-0 left-0 w-full h-full overflow-hidden"
                          style={{
                            clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)",
                          }}
                        >
                          <img
                            src={card.afterImage}
                            alt="Sharp Result"
                            className="absolute top-0 left-0 w-full h-full object-cover"
                          />
                        </div>
                      </>
                    )}

                    {/* === CARD 2: BACKGROUND REMOVAL === */}
                    {card.type === "bg-removal" && (
                      <>
                        <div className="absolute inset-0 h-full w-1/2 bg-white bg-[linear-gradient(45deg,_#e5e7eb_25%,_transparent_25%),_linear-gradient(-45deg,_#e5e7eb_25%,_transparent_25%),_linear-gradient(45deg,_transparent_75%,_#e5e7eb_75%),_linear-gradient(-45deg,_transparent_75%,_#e5e7eb_75%)] bg-[length:40px_40px] bg-[position:0_0,_0_20px,_20px_-20px,_-20px_0]" />
                        <div
                          className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(160deg,_#2CCCD6_0%,_#009DA5_100%)]"
                          style={{
                            clipPath:
                              "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)",
                          }}
                        />
                        <img
                          src={card.afterImage}
                          alt="Result"
                          className="absolute top-0 left-0 w-full h-full object-cover z-10"
                          style={{
                            clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)",
                          }}
                        />
                        <img
                          src={card.beforeImage}
                          alt="Original"
                          className="absolute top-0 left-0 w-full h-full object-cover z-20"
                          style={{
                            clipPath:
                              "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)",
                          }}
                        />
                      </>
                    )}

                    {/* === CARD 3: UPSCALING === */}
                    {card.type === "upscaling" && (
                      <>
                        <img
                          src={card.beforeImage}
                          alt="Low Res Source"
                          className="absolute top-0 left-0 w-full h-full object-cover scale-105"
                          style={{ filter: "url(#pixelate-filter)" }}
                        />
                        <div
                          className="absolute top-0 left-0 w-full h-full overflow-hidden"
                          style={{
                            clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)",
                          }}
                        >
                          <img
                            src={card.afterImage}
                            alt="High Res Result"
                            className="absolute top-0 left-0 w-full h-full object-cover"
                          />
                        </div>
                      </>
                    )}

                    {/* CENTER DASHED LINE */}
                    <div className="absolute top-0 bottom-0 left-1/2 w-0.5 -ml-[1px] border-l-2 border-dashed border-white z-30 pointer-events-none drop-shadow-md"></div>
                  </div>

                  {/* --- CONTENT AREA --- */}
                  <div className="flex items-center justify-between p-6 w-full bg-white">
                    <div className="flex flex-col items-start gap-1">
                      <h3 className="[font-family:'Urbanist',Helvetica] font-black text-zinc-900 text-xl tracking-tight leading-tight">
                        {card.title}
                      </h3>
                      <p className="[font-family:'Poppins',Helvetica] font-normal text-zinc-500 text-sm leading-tight">
                        {card.subtitle}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-10 h-10 bg-zinc-100 rounded-full hover:bg-zinc-200 flex items-center justify-center"
                    >
                      <ChevronRightIcon className="w-5 h-5 text-zinc-900" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
