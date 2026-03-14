"use client";

import React from "react";
import { Badge } from "../Ui/badge";
import { Card, CardContent } from "../Ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../Ui/avatar";

export const HeroBannerSection = () => {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={`star-${i}`} className="text-yellow-400">
          ★
        </span>
      );
    }
    if (hasHalfStar) {
      stars.push(
        <span key="star-half" className="text-yellow-400 opacity-50">
          ★
        </span>
      );
    }
    return stars;
  };

  const testimonialData = [
    [
      {
        avatar: "/image-3.png",
        name: "Sarah Khan",
        role: "Graphic Designer",
        text: "The upscaling feature is mind-blowing! I can take low-resolution images and make them print-ready in seconds.",
        rating: 4.5,
        socialIcon: "/logos-whatsapp-icon.svg",
        socialIconClass: "w-[31.76px] h-8",
      },
      {
        avatar: "/image-4.png",
        name: "David K.",
        role: "Content Creator",
        text: "My social media posts look sharper and more professional than ever. Photo360 AI is now part of my daily workflow.",
        rating: 5.0,
        socialIcon: "/instagram.svg",
        socialIconClass: "",
      },
    ],
    [
      {
        avatar: "/image-5.png",
        name: "Nusrat Hossain",
        role: "Shopify Seller",
        text: "Photo360 AI completely transformed how I manage product photos. The background removal is flawless, and it saves me hours every week.",
        rating: 5.0,
        socialIcon: "/messenger.svg",
        socialIconClass: "w-[31.81px] h-8",
      },
      {
        avatar: "/image-3.png",
        name: "Emma R.",
        role: "eCommerce Store Owner",
        text: "Clean product photos used to take hours of editing. Now, it's just one click. My store visuals look 10x better!",
        rating: 4.5,
        socialIcon: "/logos-whatsapp-icon.svg",
        socialIconClass: "w-[31.76px] h-8",
      },
    ],
    [
      {
        avatar: "/image-4.png",
        name: "Rafiul Ahmed",
        role: "Professional Photographer",
        text: "I've tried countless tools, but nothing matches the clarity and detail enhancement Photo360 AI delivers. It's like having a personal photo editor.",
        rating: 5.0,
        socialIcon: "/x-twitter.svg",
        socialIconClass: "",
      },
      {
        avatar: "/image-5.png",
        name: "Noah L.",
        role: "Marketing Specialist",
        text: "The image enhancement tool adds perfect lighting and depth — great for campaign visuals. It feels like professional retouching, automated.",
        rating: 5.0,
        socialIcon: "/messenger.svg",
        socialIconClass: "w-[31.81px] h-8",
      },
    ],
  ];

  return (
    <section className="gap-12 px-4 md:px-16 py-24 bg-[#00000008] flex flex-col items-center w-full">
      <div className="flex flex-col max-w-[1400px] items-center gap-10 w-full">
        <header className="flex flex-col max-w-[720px] items-center justify-center gap-2 w-full">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-[#0000000d]"
          >
            <div className="w-2 h-2 bg-indigo-600 rounded-full" />
            <span className="[font-family:'Poppins',Helvetica] font-normal text-zinc-900 text-sm tracking-[0] leading-[21px]">
              Testimonial
            </span>
          </Badge>

          <h2 className="self-stretch [font-family:'Urbanist',Helvetica] font-black text-zinc-800 text-3xl md:text-5xl text-center tracking-[0] leading-[normal]">
            LOVED BY CREATORS EVERYWHERE
          </h2>
        </header>

        <div className="flex flex-col max-w-[1400px] items-center w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch w-full">
            {testimonialData.map((column, columnIndex) => (
              <div
                key={`column-${columnIndex}`}
                className="flex flex-col items-start gap-4 flex-1"
              >
                {column.map((testimonial, cardIndex) => (
                  <Card
                    key={`card-${columnIndex}-${cardIndex}`}
                    className="w-full h-ful bg-[#ffffff8f] rounded-3xl border-[#0000000d]"
                  >
                    <CardContent className="flex flex-col gap-5 p-6 h-full">
                      <div className="flex items-center gap-3 self-stretch w-full">
                        <Avatar className="w-12 h-12">
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="object-cover"
                          />
                          <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                        </Avatar>

                        <div className="inline-flex flex-col items-start">
                          <div className="[font-family:'Poppins',Helvetica] font-bold text-zinc-900 text-base tracking-[0] leading-6 whitespace-nowrap">
                            {testimonial.name}
                          </div>
                          <div className="[font-family:'Poppins',Helvetica] font-normal text-zinc-600 text-sm tracking-[0] leading-[21px] whitespace-nowrap">
                            {testimonial.role}
                          </div>
                        </div>
                      </div>

                      <p className="flex-1 [font-family:'Urbanist',Helvetica] font-semibold text-zinc-600 text-base leading-6 line-clamp-3">
                        {testimonial.text}
                      </p>

                      <div className="flex items-center justify-between self-stretch w-full">
                        <div className="inline-flex items-center gap-1">
                          <span className="[font-family:'Lexend',Helvetica] font-bold text-slate-900 text-base tracking-[0] leading-6 whitespace-nowrap">
                            {testimonial.rating.toFixed(1)}
                          </span>
                          {renderStars(testimonial.rating)}
                        </div>
                        <div className="inline-flex items-center justify-center">
                          <img
                            src={testimonial.socialIcon}
                            alt="social icon"
                            className={`object-contain ${
                              testimonial.socialIconClass || "w-6 h-6"
                            }`}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
