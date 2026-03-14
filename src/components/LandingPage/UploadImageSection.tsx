"use client";

import React from "react";
import { Badge } from "../Ui/badge";
import { Card, CardContent } from "../Ui/card";
import Image from "next/image";

export const UploadImageSection = () => {
  const steps = [
    {
      number: "1",
      displayNumber: "01",
      title: "Upload Your Image",

      description:
        "Drag and drop any photo — portrait, product, or scenery. Our AI instantly analyzes your image to prepare it for enhancement.",
      image: "/image-20.png",
    },
    {
      number: "2",
      displayNumber: "02",
      title: "Choose Your AI Tool",

      description: (
        <div className="flex flex-col gap-1">
          <p>Select the feature you need:</p>
          <ul className="flex flex-col gap-1 mt-1">
            <li className="flex items-start gap-3">
              <span className="mt-[10px] w-1 h-1 rounded-full bg-[#ffffff99] shrink-0" />
              <span>Enhance to restore clarity and color</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-[10px] w-1 h-1 rounded-full bg-[#ffffff99] shrink-0" />
              <span>Remove Background to isolate subjects instantly</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-[10px] w-1 h-1 rounded-full bg-[#ffffff99] shrink-0" />
              <span>
                Upscale to boost resolution up to 4× without losing detail
              </span>
            </li>
          </ul>
        </div>
      ),
      image: "/image-24.png",
    },
    {
      number: "3",
      displayNumber: "03",
      title: "Download the Final Result",

      description:
        "In seconds, your image is ready — enhanced, clean, and crystal-clear. Download it in HD quality, ready to use anywhere.",
      image: "/image-23.png",
    },
  ];

  return (
    <section className="justify-center px-4 md:px-16 py-32 self-stretch bg-[linear-gradient(180deg,rgba(70,51,255,1)_0%,rgba(208,99,252,1)_53%,rgba(139,75,253,0.6)_100%)] flex flex-col items-center gap-2.5 relative w-full flex-[0_0_auto]">
      <div className="flex flex-col max-w-[1400px] items-center gap-16 relative w-full flex-[0_0_auto] z-10">
        <div className="flex flex-col items-center gap-12 relative self-stretch w-full flex-[0_0_auto]">
          <div className="max-w-[720px] flex flex-col items-center gap-2.5 relative w-full flex-[0_0_auto]">
            <Badge
              variant="outline"
              className="bg-[#ffffff08] border-[#ffffff33] inline-flex items-center gap-2 px-4 py-2 relative flex-[0_0_auto] rounded-full border border-solid"
            >
              <div className="relative w-2 h-2 bg-white rounded-full" />
              <span className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-white text-sm tracking-[0] leading-[21px] whitespace-nowrap">
                How to
              </span>
            </Badge>

            <h2 className="relative self-stretch [font-family:'Urbanist',Helvetica] font-black text-white text-3xl md:text-5xl text-center tracking-[0] leading-[normal]">
              EDIT SMARTER — IN JUST 3 SIMPLE STEPS
            </h2>
          </div>

          <div className="flex gap-4 self-stretch w-full flex-col items-start relative flex-[0_0_auto]">
            {steps.map((step, index) => (
              <Card
                key={index}
                className="flex flex-col md:flex-row items-center gap-1 p-2 relative self-stretch w-full flex-[0_0_auto] bg-[#000000cc] rounded-[40px] border border-solid border-[#00000008] shadow-[0px_14px_31px_#0000000d,0px_56px_56px_#0000000a,0px_126px_76px_#00000008,0px_224px_90px_#00000003,0px_350px_98px_transparent]"
              >
                <CardContent className="flex flex-col items-start justify-between p-6 md:p-16 relative flex-1 self-stretch grow">
                  <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                    <Badge
                      className="inline-flex h-8 items-center justify-center gap-1 px-3 py-2
                             bg-[#5732fbcc] rounded-full border border-[#0000000f]
                             cursor-pointer
                             hover:bg-[#5732fbcc] hover:text-white"
                    >
                      <span className="font-['Poppins',Helvetica] font-normal text-white text-sm">
                        Step
                      </span>
                      <span className="font-['Urbanist',Helvetica] font-black text-white text-base">
                        {step.number}
                      </span>
                    </Badge>

                    <div className="flex flex-col items-start gap-2 p-2 relative self-stretch w-full flex-[0_0_auto]">
                      <h3 className="relative flex items-center justify-start self-stretch mt-[-1.00px] [font-family:'Urbanist',Helvetica] font-black text-white text-3xl md:text-[40px] tracking-[0] leading-[normal]">
                        {step.title}
                      </h3>

                      <div className="relative flex flex-col items-start justify-start self-stretch [font-family:'Urbanist',Helvetica] font-medium text-[#ffffff99] text-lg tracking-[0] leading-[27px]">
                        {step.description}
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:flex items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.4)_0%,rgba(255,255,255,0.04)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] text-transparent text-8xl leading-[normal] relative w-fit [font-family:'Urbanist',Helvetica] font-black tracking-[0] whitespace-nowrap">
                    {step.displayNumber}
                  </div>
                </CardContent>

                <div className="relative w-full md:w-auto md:flex-1 grow h-[300px] md:h-[480px] rounded-[32px] overflow-hidden bg-zinc-800">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
