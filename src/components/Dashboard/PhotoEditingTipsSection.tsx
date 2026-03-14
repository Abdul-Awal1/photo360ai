"use client";

import { ChevronRightIcon, LightbulbIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "../Ui/button";
import { Card, CardContent } from "../Ui/card";

const tipsData = [
  {
    image: "/enhancement-area-6.png",
    title:
      "See how Photo360 AI's upscaling and enhancement tools can restore clarity and color to old or blurry images.",
    category: "Enhancing",
    date: "14 MAY 2025",
  },
  {
    image: "/enhancement-area-7.png",
    title: "The Future of Photo Editing: How AI is Changing Creativity",
    category: "Enhancing",
    date: "14 MAY 2025",
  },
  {
    image: "/enhancement-area-8.png",
    title: "5 Ways AI Background Removal Can Boost Your Online Store",
    category: "BG Remove",
    date: "14 MAY 2025",
  },
  {
    image: "/enhancement-area-9.png",
    title: "How to Turn Low-Quality Photos into Stunning Visuals with AI",
    category: "Enhancing",
    date: "14 MAY 2025",
  },
];

const PhotoEditingTipsSection = () => {
  return (
    <section className="pt-6 pb-16 px-4 md:px-16 flex flex-col items-center gap-4 w-full">
      <header className="flex items-center justify-between w-full">
        <div className="inline-flex items-center gap-2">
          <LightbulbIcon className="w-6 h-6 text-zinc-800" />
          <h2 className="[font-family:'Urbanist',Helvetica] font-semibold text-zinc-800 text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap">
            Photo Editing Tips
          </h2>
        </div>

        <Button
          variant="ghost"
          className="gap-1 pl-3 pr-4 py-2.5 rounded-full h-auto hover:bg-zinc-100"
        >
          <span className="[font-family:'Urbanist',Helvetica] font-semibold text-zinc-800 text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap">
            See More
          </span>
          <ChevronRightIcon className="w-5 h-5 text-zinc-800" />
        </Button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {tipsData.map((tip, index) => (
          <Card
            key={index}
            className="rounded-2xl overflow-hidden border border-solid border-[#00000012] bg-white flex flex-col hover:shadow-md transition-shadow"
          >
            <div className="relative w-full aspect-[4/3] bg-[#f8f8f8]">
              <Image
                src={tip.image}
                alt="Enhancement area"
                fill
                className="object-contain p-4"
              />
            </div>

            <CardContent className="flex flex-col items-start gap-4 pt-5 pb-6 px-5 md:px-6 flex-1">
              <h3 className="[font-family:'Urbanist',Helvetica] font-bold text-zinc-800 text-base md:text-lg leading-[24px] md:leading-[27px] tracking-[0] line-clamp-3">
                {tip.title}
              </h3>

              <div className="mt-auto flex items-center justify-between w-full pt-2">
                <span className="font-body-base text-zinc-600 text-xs md:text-sm whitespace-nowrap">
                  {tip.category}
                </span>
                <time className="font-body-base text-zinc-400 text-xs md:text-sm whitespace-nowrap">
                  {tip.date}
                </time>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default PhotoEditingTipsSection;
