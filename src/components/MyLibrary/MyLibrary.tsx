"use client";

import {
  ChevronDownIcon,
  CloudIcon,
  DownloadIcon,
  Edit2Icon,
} from "lucide-react";
import Image from "next/image";
import { Button } from "../Ui/button";
import { Progress } from "../Ui/progress";

const photoRows = [
  { src: "/photo.png", alt: "Woman with coffee" },
  { src: "/photo-1.png", alt: "Groceries in bag" },
  { src: "/photo-2.png", alt: "Wristwatch" },
  { src: "/photo-3.png", alt: "Business man" },
  { src: "/photo-4.png", alt: "Starfish in water" },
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
      <main className="flex flex-col items-center gap-8 px-4 md:px-16 py-8 md:py-16 w-full max-w-[1900px]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 w-full">
          {/* Header Section */}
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

            {/* Storage Progress Bar */}
            <div className="group relative inline-flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl border border-[#0000000d] w-full sm:w-auto bg-white cursor-pointer">
              {/* Left Icon */}
              <div className="inline-flex items-center gap-2.5 p-2 md:p-2.5 bg-[#0000000d] rounded-lg">
                <CloudIcon className="w-5 h-5 text-zinc-600" />
              </div>

              {/* Storage Bar Info */}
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

              {/* --- HOVER POPOVER CARD --- */}
              <div className="absolute top-full right-0 mt-3 w-[280px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none group-hover:pointer-events-auto">
                {/* Top Row (Icon + Text + Progress) */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2.5 bg-gray-50 rounded-xl">
                    <CloudIcon className="w-5 h-5 text-zinc-600" />
                  </div>
                  <div className="flex flex-col flex-1 gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-zinc-800 text-sm">
                        Storage
                      </span>
                      <span className="text-xs font-bold text-zinc-800">
                        25MB/100MB
                      </span>
                    </div>
                    <Progress value={25} className="w-full h-1 bg-gray-100" />
                  </div>
                </div>

                {/* Info Text Section */}
                <div className="space-y-3 mb-6">
                  <p className="text-[11px] text-zinc-500 font-medium">
                    Resets on Dec 1, 2025 at 6:00 AM
                  </p>
                  <p className="text-[13px] text-zinc-700 font-semibold leading-relaxed">
                    Upgrade to Pro for 2 GB, or to <br /> Pro+ for 100 GB
                  </p>
                </div>

                {/* Gradient Button */}
                <button className="w-full py-3.5 bg-gradient-to-r from-[#b166f8] to-[#5b46f6] text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 hover:opacity-90 transition-opacity">
                  <img
                    src="/rocket_launch.svg"
                    alt="rocket"
                    className="w-5 h-5"
                  />
                  Get More Storage
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Library Grid with Hover Effect */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
          {photoRows.map((photo, index) => (
            <div
              key={index}
              className="group relative h-[250px] md:h-[300px] rounded-2xl border border-[#0000000d] overflow-hidden cursor-pointer bg-zinc-50"
            >
              {/* Image - No zoom effect now */}
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
              />

              {/* Hover Overlay - Purely functional view */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 z-10">
                {/* Edit Image Button */}
                <button className="flex items-center gap-2 px-6 py-3 bg-zinc-900/90 text-white rounded-full font-bold text-sm shadow-lg hover:bg-black transition-colors">
                  <Edit2Icon className="w-5 h-5" />
                  Edit Image
                </button>

                {/* Download Button */}
                <button className="flex items-center gap-2 px-6 py-3 bg-[#0043fc] text-white rounded-full font-bold text-sm shadow-lg hover:bg-[#0035cc] transition-colors">
                  <DownloadIcon className="w-5 h-5" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
