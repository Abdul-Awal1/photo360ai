"use client";

import React from "react";
import { Badge } from "../Ui/badge";
import { Card, CardContent } from "../Ui/card";
import { Button } from "../Ui/button";
import { ChevronRightIcon } from "lucide-react";

const blogPosts = [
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

export const CreatorTestimonialsSection = () => {
  return (
    <section className="flex flex-col items-center justify-center py-24 px-4 w-full bg-[#00000008]">
      <div className="flex flex-col max-w-[1400px] w-full items-center gap-12">
        <div className="flex flex-col items-center gap-4 text-center max-w-[720px]">
          <Badge
            variant="outline"
            className="border-[#0000000d] inline-flex items-center gap-2 px-4 py-2 rounded-full"
          >
            <div className="w-2 h-2 bg-indigo-600 rounded-full" />
            <span className="font-['Poppins',sans-serif] font-normal text-zinc-900 text-sm leading-[21px]">
              Blogs
            </span>
          </Badge>

          <h2 className="font-['Urbanist',sans-serif] font-black text-zinc-800 text-4xl md:text-5xl text-center leading-tight">
            INSIGHTS &amp; TIPS FROM THE WORLD OF AI PHOTOGRAPHY
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="flex flex-col bg-white rounded-[20px] overflow-hidden border border-[#00000012]"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-[230px] object-cover"
              />

              <CardContent className="flex flex-col gap-3 pt-5 pb-6 px-6">
                <h3 className="font-['Urbanist',sans-serif] font-bold text-zinc-800 text-lg leading-[27px] line-clamp-2">
                  {post.title}
                </h3>

                <div className="flex items-center justify-between w-full">
                  <span className="font-['Poppins',sans-serif] text-zinc-600 text-sm">
                    {post.category}
                  </span>

                  <span className="font-['Poppins',sans-serif] text-zinc-600 text-sm">
                    {post.date}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button
          variant="outline"
          className="inline-flex items-center gap-1 pl-5 pr-3 py-3 rounded-full border border-zinc-200"
        >
          <span className="font-['Poppins',sans-serif] text-zinc-800 text-sm">
            More Blogs
          </span>
          <ChevronRightIcon className="w-6 h-6" />
        </Button>
      </div>
    </section>
  );
};
