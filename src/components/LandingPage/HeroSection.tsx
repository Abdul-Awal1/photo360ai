// File: src/app/components/LandingPage/HeroSection.tsx
import React, { useMemo } from "react";
import SmoothScrollLink from "./SmoothScrollLink";
import Link from "next/link";
import {
  CheckCircle2,
  FileCheck2,
  MessageSquare,
  ThumbsUp,
  Wand2,
  Facebook,
  Instagram,
  Star,
  Zap,
  Bell,
  Brain,
  MessageCircle as WhatsAppIcon,
  ShoppingCart,
} from "lucide-react";

const HeroSection: React.FC = () => {
  const backgroundIcons = [
    {
      Icon: Instagram,
      style: {
        top: "15%",
        left: "10%",
        fontSize: "24px",
        animationDelay: "0.5s",
        animationDuration: "5s",
      },
    },
    {
      Icon: Facebook,
      style: {
        top: "20%",
        left: "88%",
        fontSize: "28px",
        animationDelay: "1s",
        animationDuration: "6s",
      },
    },
    {
      Icon: MessageSquare,
      style: {
        top: "80%",
        left: "8%",
        fontSize: "22px",
        animationDelay: "1.5s",
        animationDuration: "7s",
      },
    },
    {
      Icon: ThumbsUp,
      style: {
        top: "85%",
        left: "90%",
        fontSize: "26px",
        animationDelay: "2s",
        animationDuration: "5.5s",
      },
    },
    {
      Icon: WhatsAppIcon,
      style: {
        top: "50%",
        left: "5%",
        fontSize: "25px",
        animationDelay: "0.2s",
        animationDuration: "6.5s",
      },
    },
    {
      Icon: ShoppingCart,
      style: {
        top: "45%",
        left: "93%",
        fontSize: "28px",
        animationDelay: "2.5s",
        animationDuration: "7s",
      },
    },
    {
      Icon: Star,
      style: {
        top: "5%",
        left: "20%",
        fontSize: "20px",
        animationDelay: "3s",
        animationDuration: "5s",
      },
    },
    {
      Icon: Brain,
      style: {
        top: "5%",
        left: "80%",
        fontSize: "20px",
        animationDelay: "3.5s",
        animationDuration: "6s",
      },
    },
    {
      Icon: MessageSquare,
      style: {
        top: "15%",
        left: "65%",
        fontSize: "22px",
        animationDelay: "4s",
        animationDuration: "7.5s",
      },
    },
    {
      Icon: Zap,
      style: {
        top: "3%",
        left: "50%",
        fontSize: "24px",
        animationDelay: "1.2s",
        animationDuration: "5.8s",
      },
    },
    {
      Icon: Bell,
      style: {
        top: "35%",
        left: "30%",
        fontSize: "26px",
        animationDelay: "2.8s",
        animationDuration: "6.2s",
      },
    },
    {
      Icon: ThumbsUp,
      style: {
        top: "65%",
        left: "80%",
        fontSize: "28px",
        animationDelay: "0.8s",
        animationDuration: "7.1s",
      },
    },
    {
      Icon: Star,
      style: {
        top: "95%",
        left: "45%",
        fontSize: "21px",
        animationDelay: "4.5s",
        animationDuration: "5.3s",
      },
    },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); // stop immediate navigation
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("trackCustom", "StartFreeTrialClicked");
      // Or standard: (window as any).fbq("track", "Lead");
    }
    // Small delay to ensure fbq sends before redirect
    setTimeout(() => {
      window.location.href = "/auth/signin";
    }, 150);
  };
  // Moved companies here for the new trust orb
  const companies = [
    "TechCrunch",
    "Forbes",
    "Entrepreneur",
    "Inc.",
    "Fast Co.",
    "Wired",
  ];
  return (
    <section
      id="hero"
      className="gradient-bg-hero text-white py-16 md:py-24 text-center rounded-b-3xl shadow-xl relative overflow-hidden"
    >
      {/* Left Side Card - Visible on larger screens */}
      {/* <div className="hidden xl:block absolute top-1/2 left-10 2xl:left-40 animate-fade-in-left w-64">
        <img
          src="/Asset2.svg"
          alt="14 Days Free Trial"
          className="w-full h-auto"
        />
      </div> */}

      {/* Right Side Card - Visible on larger screens */}
      {/* <div className="hidden xl:block absolute top-1/2 right-10 2xl:right-24 animate-fade-in-right w-80">
        <img src="/Asset1.svg" alt="Features List" className="w-full h-auto" />
      </div> */}
      {/* Container for the animated background icons */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {backgroundIcons.map((data, index) => (
          <data.Icon
            key={index}
            className="pulse-icon"
            style={data.style}
            strokeWidth={1.5}
          />
        ))}
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
          Meet Your AI-Powered Facebook Page Manager.
        </h1>
        <p className="text-base sm:text-lg md:text-xl mb-10 max-w-4xl mx-auto opacity-90">
          <strong>Reply Master AI</strong> automatically replies to comments,
          detects negative sentiment, and alerts admins — all in real time.
        </p>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a
            href="/auth/signup"
            // onClick={handleClick}
            className="btn-primary"
          >
            Register Now
          </a>
          {/* <SmoothScrollLink href="#demo" className="btn-secondary"> */}

          <a
            href="/try-demo"
            // onClick={handleClick}
            className="btn-secondary"
          >
            Try Demo
          </a>
          {/* </SmoothScrollLink> */}
        </div>
        <p className="mt-4 text-sm opacity-80">
          No credit card required. Cancel anytime.
        </p>
        {/* ++ EDITED TRUST ORB ELEMENT - Made more prominent ++ */}
        {/* <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-10 lg:left-24 w-48 h-48 md:w-56 md:h-56 hidden md:block">
          <div className="relative w-full h-full">
            <div
              className="absolute inset-0 bg-white bg-opacity-10 rounded-full border-2 border-yellow-300 border-opacity-50 flex items-center justify-center"
              style={{ animation: `pulse-glow 5s infinite ease-in-out` }}
            >
              <div className="text-center">
                <p
                  className="font-extrabold text-xl text-yellow-300"
                  style={{
                    textShadow: "0px 0px 10px rgba(250, 204, 21, 0.5)",
                  }}
                >
                  Trusted By
                </p>
                <p className="font-semibold text-base opacity-90">500+ Pages</p>
              </div>
            </div>
            <div className="absolute inset-0 trust-orb-spinner">
              {companies.map((name, index) => {
                const angle = index * (360 / companies.length);
                const logoStyle = {
                  transform: `rotate(${angle}deg) translate(110px) rotate(-${angle}deg)`, // 110px is radius for md size
                };
                return (
                  <div
                    key={name}
                    className="absolute top-1/2 left-1/2 -mt-5 -ml-5 w-10 h-10 flex items-center justify-center"
                    style={logoStyle}
                  >
                    <div className="bg-white bg-opacity-25 text-white text-xs font-bold rounded-full w-12 h-12 flex items-center justify-center text-center p-1 backdrop-blur-sm shadow-lg hover:bg-opacity-40 transition-all duration-300">
                      {name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div> */}
        {/* The responsive comment box */}
        <div className="mt-12 text-left max-w-3xl mx-auto bg-white rounded-xl p-2 sm:p-4 md:p-6 shadow-lg text-gray-800 space-y-4 sm:space-y-6 float-up-down">
          {/* Olivia's Comment */}

          <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
            <div className="flex items-start space-x-2 sm:space-x-3">
              <img
                src="https://placehold.co/40x40/facc15/4d7c0f?text=OM"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0"
                alt="Olivia"
                onError={(e) =>
                  (e.target.src =
                    "https://placehold.co/40x40/e0e0e0/ffffff?text=Err")
                }
              />
              <div className="flex-1 min-w-0">
                <div className="bg-gray-100 p-3 rounded-xl">
                  <p className="font-semibold text-sm">Olivia Martinez</p>
                  <p className="text-sm mt-1">
                    This is exactly the kind of modern UI I was looking for! The
                    nested replies are so clean.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold mt-1 px-3">
                  <span className=" flex items-center gap-1">
                    <ThumbsUp size={14} /> Like
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare size={14} /> Reply
                  </span>
                  <span>3h</span>
                </div>

                {/* AI's Reply */}
                <div
                  className="mt-3 pl-2 sm:pl-3 border-l-2 border-gray-200 animate-fade-up"
                  style={{ animationDelay: "0.5s" }}
                >
                  <div className="flex items-start space-x-2 sm:space-x-3">
                    <img
                      src="https://placehold.co/40x40/6366f1/ffffff?text=AI"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full ring-2 ring-blue-500 p-0.5 flex-shrink-0"
                      alt="AI"
                      onError={(e) =>
                        (e.target.src =
                          "https://placehold.co/40x40/e0e0e0/ffffff?text=Err")
                      }
                    />
                    <div className="flex-1 min-w-0">
                      <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl">
                        <p className="font-semibold text-sm text-blue-800 flex items-center">
                          Reply Master AI <Wand2 size={14} className="ml-2" />
                        </p>
                        <p className="text-sm mt-1">
                          We're glad you like it! The goal was to make
                          conversations easy to follow.
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold mt-1 px-3">
                        <span className="flex items-center gap-1">
                          <ThumbsUp size={14} /> Like
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare size={14} /> Reply
                        </span>
                        <span>2h</span>
                      </div>

                      {/* Sophia's Reply */}
                      <div
                        className="mt-3 pl-2 sm:pl-3 border-l-2 border-gray-200 animate-fade-up"
                        style={{ animationDelay: "1s" }}
                      >
                        <div className="flex items-start space-x-2 sm:space-x-3">
                          <img
                            src="https://placehold.co/40x40/f9a8d4/831843?text=SR"
                            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full flex-shrink-0"
                            alt="Sophia"
                            onError={(e) =>
                              (e.target.src =
                                "https://placehold.co/40x40/e0e0e0/ffffff?text=Err")
                            }
                          />
                          <div className="flex-1 min-w-0">
                            <div className="bg-gray-100 p-3 rounded-xl">
                              <p className="font-semibold text-sm">
                                Sophia Rodriguez
                              </p>
                              <p className="text-sm mt-1">
                                Absolutely. The vertical lines really help track
                                the conversation flow. Great job!
                              </p>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold mt-1 px-3">
                              <span className=" flex items-center gap-1">
                                <ThumbsUp size={14} /> Like
                              </span>
                              <span className="flex items-center gap-1">
                                <MessageSquare size={14} /> Reply
                              </span>
                              <span>1h</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ben's Comment */}
          <div className="animate-fade-up" style={{ animationDelay: "1.5s" }}>
            <div className="flex items-start space-x-2 sm:space-x-3">
              <img
                src="https://placehold.co/40x40/99f6e4/0f766e?text=BC"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0"
                alt="Ben"
                onError={(e) =>
                  (e.target.src =
                    "https://placehold.co/40x40/e0e0e0/ffffff?text=Err")
                }
              />
              <div className="flex-1 min-w-0">
                <div className="bg-gray-100 p-3 rounded-xl">
                  <p className="font-semibold text-sm">Ben Carter</p>
                  <p className="text-sm mt-1">
                    Can this be integrated with Shopify to pull product info for
                    replies?
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold mt-1 px-3">
                  <span className="flex items-center gap-1">
                    <ThumbsUp size={14} /> Like
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare size={14} /> Reply
                  </span>
                  <span>1d</span>
                </div>

                {/* AI Reply */}
                <div
                  className="mt-3 pl-2 sm:pl-3 border-l-2 border-gray-200 animate-fade-up"
                  style={{ animationDelay: "2s" }}
                >
                  <div className="flex items-start space-x-2 sm:space-x-3">
                    <img
                      src="https://placehold.co/40x40/6366f1/ffffff?text=AI"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full ring-2 ring-blue-500 p-0.5 flex-shrink-0"
                      alt="AI"
                      onError={(e) =>
                        (e.target.src =
                          "https://placehold.co/40x40/e0e0e0/ffffff?text=Err")
                      }
                    />
                    <div className="flex-1 min-w-0">
                      <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl">
                        <p className="font-semibold text-sm text-blue-800 flex items-center">
                          Reply Master AI <Wand2 size={14} className="ml-2" />
                        </p>
                        <p className="text-sm mt-1 text-blue-900">
                          Yes! Our Pro and Enterprise plans include Shopify
                          integration to provide context-aware, product-specific
                          answers.
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold mt-1 px-3">
                        <span className=" flex items-center gap-1">
                          <ThumbsUp size={14} /> Like
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare size={14} /> Reply
                        </span>
                        <span>22h</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-16 -right-10 md:-bottom-[100px] md:-right-[130px] lg:-bottom-[100px] lg:-right-[130px] w-32 h-32 md:w-48 md:h-48 bg-[#1d4ed8] rounded-full flex items-center justify-center text-white text-5xl font-bold ai-illustration-float opacity-80">
            <div className="">
              <img
                src="/Icon_W.svg" // Replace with your actual file path
                alt="Robot"
                className="w-12 h-12 md:w-16 md:h-16 object-contain bg-opacity-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
