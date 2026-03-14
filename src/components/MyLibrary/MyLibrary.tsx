"use client";

import { ChevronDownIcon, CloudIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "../Ui/button";
import { Progress } from "../Ui/progress";

const photoRows = [
  { src: "/photo.png", alt: "Woman with coffee" },
  { src: "/photo-1.png", alt: "Groceries in bag" },
  { src: "/photo-2.png", alt: "Wristwatch" },
  { src: "/photo-3.png", alt: "Business man" },
  { src: "/photo-4.png", alt: "/photo-4.png", alt: "Starfish in water" },
  { src: "/photo-5.png", alt: "Cloud in sky" },
  { src: "/photo-6.png", alt: "Clock on wall" },
  { src: "/photo-7.png", alt: "Tree in winter" },
  { src: "/photo-8.png", alt: "Geometric pattern" },
  { src: "/photo-9.png", alt: "White corridor" },
  { src: "/photo-10.png", alt: "Typewriter" },
  { src: "/photo-11.png", alt: "Minimalist chair" },
];

export default function MyLibrary() {
  return (
    <div className="flex flex-col items-center pt-8 md:pt-16 pb-0 px-0 relative bg-white min-h-screen">
      <main className="flex flex-col items-center gap-8 px-4 md:px-16 py-8 md:py-16 w-full max-w-7xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 w-full">
          <div className="inline-flex items-center gap-2">
            <Image
              alt="Perm media"
              src="/perm-media.svg"
              width={24}
              height={24}
            />
            <h1 className="font-[family-name:var(--font-urbanist)] font-black text-zinc-800 text-xl md:text-2xl tracking-[0] leading-[21px]">
              My Library
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8 w-full lg:w-auto">
            <div className="flex flex-wrap items-center gap-1">
              <Button
                variant="ghost"
                className="inline-flex items-center gap-1 px-2 md:px-3 py-2 rounded-full hover:bg-zinc-100 h-auto"
              >
                <span className="text-xs md:text-sm text-zinc-800">
                  Edit Types
                </span>
                <span className="font-bold text-xs md:text-sm text-zinc-800">
                  All
                </span>
                <ChevronDownIcon className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
              <Button
                variant="ghost"
                className="inline-flex items-center gap-1 px-2 md:px-3 py-2 rounded-full hover:bg-zinc-100 h-auto"
              >
                <span className="text-xs md:text-sm text-zinc-800">
                  Sort By
                </span>
                <span className="font-bold text-xs md:text-sm text-zinc-800">
                  Latest
                </span>
                <ChevronDownIcon className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>

            <div className="inline-flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl border border-[#0000000d] w-full sm:w-auto bg-white">
              <div className="inline-flex items-center gap-2.5 p-2 md:p-2.5 bg-[#0000000d] rounded-lg">
                <CloudIcon className="w-5 h-5 text-zinc-600" />
              </div>
              <div className="flex flex-col items-start justify-center gap-2 flex-1 sm:min-w-[140px]">
                <div className="flex items-center justify-between w-full gap-4">
                  <span className="font-[family-name:var(--font-urbanist)] font-medium text-zinc-800 text-xs md:text-sm">
                    Storage
                  </span>
                  <span className="font-[family-name:var(--font-urbanist)] font-medium text-xs md:text-sm">
                    <span className="text-zinc-800">25MB</span>
                    <span className="text-zinc-600">/100MB</span>
                  </span>
                </div>
                <Progress value={25} className="w-full h-1 bg-[#00000012]" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
          {photoRows.map((photo, index) => (
            <div
              key={index}
              className="h-[250px] md:h-[300px] rounded-2xl border border-[#0000000d] relative overflow-hidden group cursor-pointer"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
