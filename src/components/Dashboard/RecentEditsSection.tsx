"use client";

import { HistoryIcon, ImageIcon, DownloadIcon, Edit2Icon } from "lucide-react";
import { Button } from "../Ui/button";
import { Card } from "../Ui/card";
import Image from "next/image";

const recentImages = [
  { id: 1, src: "/photo-1.png" }, // Use actual image paths
  { id: 2, src: "/photo-2.png" },
  { id: 3, src: "/photo-3.png" },
  { id: 4, src: "/photo-4.png" },
];

const RecentEditsSection = () => {
  return (
    <section className="px-4 md:px-16 py-6 flex flex-col items-center gap-4 w-full bg-white">
      <header className="flex items-center justify-between w-full mb-2">
        <div className="inline-flex items-center gap-2">
          <HistoryIcon className="w-5 h-5 text-zinc-800" />
          <h2 className="[font-family:'Urbanist',Helvetica] font-semibold text-zinc-800 text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap">
            Recent Editing
          </h2>
        </div>

        <Button
          variant="ghost"
          className="gap-2 pl-3 pr-4 py-2.5 rounded-full hover:bg-zinc-100"
        >
          <ImageIcon className="w-5 h-5" />
          <span className="[font-family:'Urbanist',Helvetica] font-semibold text-zinc-800 text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap">
            My Library
          </span>
        </Button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {recentImages.map((image) => (
          <Card
            key={image.id}
            className="group relative rounded-2xl border border-solid border-[#0000000d] overflow-hidden cursor-pointer w-full transition-all duration-300"
          >
            {/* Image Container */}
            <div className="w-full h-[300px] flex items-center justify-center bg-white relative">
              <Image
                src={image.src}
                alt={`Recent Image ${image.id}`}
                fill
                className="object-cover p-1 transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Hover Overlay - Only shows on hover */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 z-10 rounded-2xl">
              {/* Edit Image Button */}
              <button className="flex items-center gap-2 px-6 py-3 bg-[#1D1B20]/90 text-white rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-transform">
                <Edit2Icon className="w-5 h-5" />
                Edit Image
              </button>

              {/* Download Button */}
              <button className="flex items-center gap-2 px-6 py-3 bg-[#0043fc] text-white rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-transform">
                <DownloadIcon className="w-5 h-5" />
                Download
              </button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default RecentEditsSection;
