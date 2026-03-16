"use client";

import React from "react";
import {
  MailIcon,
  PhoneIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
} from "lucide-react";
import { Input } from "../Ui/input";
import { Button } from "../Ui/button";

export const StepsSection = () => {
  const productLinks = [
    { label: "Pricing", href: "#" },
    { label: "Image Enhance", href: "#" },
    { label: "Background Remove", href: "#" },
    { label: "Upscaling", href: "#" },
  ];

  const companyLinks = [
    { label: "About", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "Community", href: "#" },
  ];

  const otherLinks = [
    { label: "Blog", href: "#" },
    { label: "Terms & Condition", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Helps", href: "#" },
    { label: "FAQs", href: "#" },
  ];
  const socialLinks = [
    { icon: "/mage-x.svg", alt: "X (Twitter)", href: "#" },
    { icon: "/formkit-linkedin.svg", alt: "LinkedIn", href: "#" },
    { icon: "/line-md-youtube-filled.svg", alt: "YouTube", href: "#" },
    { icon: "/ic-baseline-whatsapp.svg", alt: "WhatsApp", href: "#" },
    { icon: "/mdi-instagram.svg", alt: "Instagram", href: "#" },
  ];
  return (
    <footer className="flex flex-col items-center justify-center gap-16 md:gap-24 pt-16 md:pt-[140px] pb-0 px-4 md:px-8 xl:px-16 relative w-full bg-black overflow-hidden">
      <div className="flex w-full max-w-[1400px] flex-col xl:flex-row items-center justify-center gap-8 md:gap-12 p-8 md:p-16 relative rounded-[40px] overflow-hidden shadow-[inset_0px_0px_80px_#ffffff40] bg-[linear-gradient(180deg,rgba(0,100,181,1)_36%,rgba(0,148,253,1)_100%)]">
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-60"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.15) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
        <div className="flex flex-col xl:flex-row items-center xl:items-end gap-8 xl:gap-[104px] relative flex-1 z-10 w-full">
          <div className="flex flex-col items-center xl:items-start justify-center gap-2.5 relative flex-1 text-center xl:text-left">
            <h2 className="relative self-stretch [font-family:'Urbanist',Helvetica] font-black text-white text-4xl md:text-[48px] lg:text-[64px] tracking-[0] leading-tight">
              STAY CONNECTED
            </h2>

            <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-medium text-white text-sm md:text-base tracking-[0] leading-normal max-w-lg mx-auto xl:mx-0">
              Join our community and get the latest AI photo editing tips,
              feature updates, and exclusive offers.
            </p>
          </div>

          <div className="flex w-full max-w-md xl:max-w-[512px] flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1 relative bg-zinc-900 rounded-2xl border border-solid border-[#ffffff14]">
            <div className="flex flex-col items-start justify-center gap-0.5 relative flex-1 rounded-lg">
              <div className="flex items-center gap-2 px-4 py-[4px] relative self-stretch w-full rounded-xl">
                <MailIcon className="w-6 h-6 text-zinc-400 shrink-0" />
                <Input
                  type="email"
                  placeholder="Ex. johndoe@example.com"
                  className="flex-1 bg-transparent border-0 font-body-base text-zinc-400 p-0 focus-visible:ring-0 placeholder:text-zinc-600"
                />
              </div>
            </div>

            <Button className="inline-flex h-12 sm:h-auto items-center justify-center gap-1 pl-5 pr-3 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all">
              <span className="[font-family:'Poppins',Helvetica] font-bold text-white text-sm tracking-[0] leading-[21px] whitespace-nowrap">
                Subscribe Us
              </span>
              <ArrowUpRightIcon className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col max-w-[1400px] items-start gap-12 relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative self-stretch w-full">
          <div className="col-span-1 lg:col-span-4 flex flex-col items-start gap-10 relative">
            <div className="flex gap-4 self-stretch w-full flex-col items-start relative">
              <div className="inline-flex items-center gap-4 relative">
                <img src="logo-1.svg" alt="logo" className="h-10 w-auto" />
                <div className="inline-flex items-center gap-2 relative flex-wrap">
                  <div className="inline-flex items-center relative">
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Urbanist',Helvetica] font-black text-white text-2xl md:text-[28px] tracking-[0] leading-[30px] whitespace-nowrap">
                      PHOTO
                    </span>
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Urbanist',Helvetica] font-black text-white text-2xl md:text-[28px] tracking-[0] leading-[30px] whitespace-nowrap">
                      360
                    </span>
                  </div>

                  <span className="bg-gradient-to-br from-violet-500 to-indigo-500 [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] text-transparent text-2xl md:text-[28px] relative w-fit mt-[-1.00px] [font-family:'Urbanist',Helvetica] font-black tracking-[0] leading-[30px] whitespace-nowrap">
                    AI
                  </span>
                </div>
              </div>

              <p className="relative self-stretch [font-family:'Outfit',Helvetica] font-normal text-[#bbbbbb] text-base tracking-[0] leading-[21px] max-w-[340px]">
                Smart. Simple. Stunning. Empowering creators with AI-driven
                photo enhancement tools that make every image shine.
              </p>

              <div className="flex flex-col items-start gap-4 relative w-full mt-2">
                <div className="inline-flex items-center gap-2 relative">
                  <div className="items-center p-2 rounded-full inline-flex gap-2.5 relative">
                    <PhoneIcon className="w-5 h-5 text-[#bbbbbb]" />
                  </div>
                  <span className="relative w-fit [font-family:'Outfit',Helvetica] font-normal text-[#bbbbbb] text-base tracking-[0] leading-6 whitespace-nowrap">
                    +447535796307
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 relative">
                  <div className="items-center p-2 rounded-full inline-flex gap-2.5 relative">
                    <MailIcon className="w-5 h-5 text-[#bbbbbb]" />
                  </div>
                  <span className="relative w-fit [font-family:'Outfit',Helvetica] font-normal text-[#bbbbbb] text-base tracking-[0] leading-6 whitespace-nowrap">
                    hello@photo360ai.com
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 lg:col-start-7 lg:col-span-6 w-full">
            <div className="grid grid-cols-2 gap-8 md:gap-16 w-full">
              <div className="flex flex-col gap-10">
                <nav className="flex flex-col items-start gap-6">
                  <h3 className="font-bold text-white text-lg">Product</h3>
                  <div className="flex flex-col gap-4">
                    {productLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        className="text-zinc-400 hover:text-white transition-colors text-base"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </nav>

                <nav className="flex flex-col items-start gap-6">
                  <h3 className="font-bold text-white text-lg">Company</h3>
                  <div className="flex flex-col gap-4">
                    {companyLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        className="text-zinc-400 hover:text-white transition-colors text-base"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </nav>
              </div>

              <div className="flex flex-col gap-10">
                <nav className="flex flex-col items-start gap-6">
                  <h3 className="font-bold text-white text-lg">Others</h3>
                  <div className="flex flex-col gap-4">
                    {otherLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        className="text-zinc-400 hover:text-white transition-colors text-base"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </nav>

                <div className="flex flex-col items-start gap-6">
                  <h3 className="font-bold text-white text-lg">Find us on</h3>
                  <div className="flex flex-wrap items-start gap-2.5">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="flex items-center justify-center w-11 h-11 bg-zinc-900 hover:bg-zinc-800 rounded-lg cursor-pointer transition-all hover:scale-105"
                      >
                        <img
                          src={social.icon}
                          alt={social.alt}
                          className="w-6 h-6 object-contain opacity-80 hover:opacity-100"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Bottom Footer Bar --- */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between relative self-stretch w-full gap-6 pb-8 border-t border-zinc-800 md:border-none pt-8 md:pt-0">
          {/* LEFT: Language Button */}
          <div className="w-full md:w-auto flex justify-center md:justify-start">
            <Button
              variant="outline"
              className="inline-flex w-fit h-10 items-center justify-center gap-1 pl-4 pr-2 py-2 rounded-xl overflow-hidden border border-solid border-[#ffffff33] bg-transparent hover:bg-zinc-900"
            >
              <div className="inline-flex items-center gap-1">
                <span className="text-white [font-family:'Poppins',Helvetica] font-normal text-sm leading-[21px] whitespace-nowrap">
                  English
                </span>
                <span className="font-semibold text-white [font-family:'Poppins',Helvetica] text-sm leading-[21px] whitespace-nowrap">
                  US
                </span>
              </div>
              <ChevronDownIcon className="w-6 h-6 text-white" />
            </Button>
          </div>

          {/* CENTER: Copyright Text */}
          {/* FIX: Used absolute positioning on MD+ screens to perfectly center it */}
          <p className="text-zinc-400 text-sm text-center whitespace-nowrap md:absolute md:left-1/2 md:-translate-x-1/2">
            © 2025 PHOTO360 AI. All rights reserved.
          </p>

          {/* RIGHT: Legal Links */}
          <div className="inline-flex items-center justify-center gap-5 relative w-full md:w-auto">
            <a
              href="#"
              className="text-zinc-400 hover:text-white transition-colors text-sm"
            >
              Cookies
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-white transition-colors text-sm"
            >
              Privacy and Policy
            </a>
          </div>
        </div>

        {/* --- Large Text --- */}
        <div className="w-full flex justify-center overflow-hidden -mb-4 md:-mb-[30px] lg:-mb-[40px]">
          <h1
            data-text="PHOTO360 AI"
            // Replaced the tailwind stroke classes with 'footer-outline-text'
            className="footer-outline-text text-[14vw] 2xl:text-[212px] font-black whitespace-nowrap leading-none select-none pointer-events-none [font-family:'Urbanist',Helvetica]"
          >
            PHOTO360 AI
          </h1>
        </div>
      </div>
    </footer>
  );
};
