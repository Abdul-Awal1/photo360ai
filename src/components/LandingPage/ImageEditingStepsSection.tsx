"use client";

import React from "react";
import { ChevronRightIcon } from "lucide-react";
import { Badge } from "../Ui/badge";
import { Card, CardContent } from "../Ui/card";
import { Button } from "../Ui/button";

export const ImageEditingStepsSection = () => {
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
    <section className="flex items-start justify-center gap-2.5 pt-10 pb-10 md:pt-6 md:pb-16 px-6 md:px-16 w-full bg-[linear-gradient(180deg,rgba(139,75,253,0.2)_0%,rgba(0,0,0,0.03)_100%)]">
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <filter id="pixelate-filter" x="0%" y="0%" width="100%" height="100%">
          <feFlood x="2" y="2" height="2" width="2" />
          <feComposite width="4" height="4" />
          <feTile result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
          <feMorphology operator="dilate" radius="0.8" />
        </filter>
      </svg>

      <div className="flex flex-col max-w-[1400px] items-center justify-center gap-8 flex-1 w-full">
        <header className="flex items-center justify-center gap-8 md:gap-14 px-0 w-full">
          <div className="flex flex-col w-full max-w-[900px] items-center gap-4">
            <div className="flex flex-col items-center gap-2.5 w-full">
              <Badge className="inline-flex items-center gap-2 px-4 py-2 bg-[#ffffff08] rounded-full border border-solid border-[#0000000d] hover:bg-[#ffffff08]">
                <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                <span className="[font-family:'Poppins',Helvetica] font-medium text-black text-sm tracking-[0] leading-[21px] whitespace-nowrap">
                  Highlighted
                </span>
              </Badge>

              <h2 className="self-stretch [font-family:'Urbanist',Helvetica] font-black text-zinc-900 text-3xl md:text-5xl text-center tracking-[0] leading-tight md:leading-[normal]">
                PERFECT PHOTOS. ZERO EFFORT.
              </h2>
            </div>
            <p className="self-stretch [font-family:'Poppins',Helvetica] font-normal text-zinc-900 text-sm text-center tracking-[0] leading-[21px]">
              Whether you&apos;re a photographer, eCommerce seller, or content
              creator, Photo360 AI gives you professional-level image quality in
              one click. No Photoshop skills, no time wasted — just perfect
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
  );
};
