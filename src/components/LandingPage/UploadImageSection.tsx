"use client";
import React, { useEffect, useRef } from "react";
import { Badge } from "../Ui/badge";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

export const UploadImageSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const cards = containerRef.current.querySelectorAll(
        ".sticky-card-container",
      );

      const stickPoint = window.innerHeight * 0.15;

      cards.forEach((card, index) => {
        const inner = card.querySelector(".card-inner") as HTMLElement;
        const rect = card.getBoundingClientRect();

        if (!inner) return;

        if (rect.top <= stickPoint + 2) {
          if (index < cards.length - 1) {
            const nextCard = cards[index + 1];
            const nextRect = nextCard.getBoundingClientRect();

            const distanceToNext = nextRect.top - stickPoint;
            const maxAnimDistance = window.innerHeight * 0.7;

            let progress = 1 - distanceToNext / maxAnimDistance;
            progress = Math.max(0, Math.min(1, progress));

            // Calculate effects based on scroll progress
            const scale = 1 - 0.05 * progress;
            const brightness = 1 - 0.4 * progress;

            // 👇 Ei line ta holo Blur er jonno
            const blurAmount = 8 * progress; // 8 ke bariye 15 ba 20 kore dekho

            const opacityAmount = 1 - 0.4 * progress;

            inner.style.transform = `scale(${scale})`;
            // 👇 Ekhane blur(${blurAmount}px) apply kora hoise
            inner.style.filter = `brightness(${brightness}) blur(${blurAmount}px)`;
            inner.style.opacity = opacityAmount.toString();
          }
        } else {
          // Reset styles when not sticky
          inner.style.transform = `scale(1)`;
          inner.style.filter = `brightness(1) blur(0px)`;
          inner.style.opacity = "1";
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="justify-center px-4 md:px-16 py-32 self-stretch bg-[linear-gradient(180deg,rgba(70,51,255,1)_0%,rgba(208,99,252,1)_53%,rgba(139,75,253,0.6)_100%)] flex flex-col items-center gap-2.5 relative w-full flex-[0_0_auto]">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_10%,black_15%,black_45%,transparent_50%,transparent_100%)]">
        {/* Ei div-ta ashol Grid toiri korbe, ar Daan-Baam e rekhe Majhkhane faka korbe */}
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#ffffff33_1px,transparent_1px),linear-gradient(to_bottom,#ffffff33_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(to_right,black_0%,black_10%,transparent_25%,transparent_75%,black_90%,black_100%)]"></div>
      </div>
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

          {/* ADDED pb-[40vh] HERE so the user can keep scrolling to overlap Step 3 */}
          <div
            ref={containerRef}
            // pb-[40vh] er jaigay pb-[100vh] ba pb-[150vh] dao
            // jate page er nicher dike onekta faka jaiga toiri hoy
            className="relative flex flex-col w-full pb-[0vh]"
          >
            <StepOne />
            <StepTwo />
            <StepThree />
          </div>
        </div>
      </div>
    </section>
  );
};
