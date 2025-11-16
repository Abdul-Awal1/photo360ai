"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import PricingSkeletonLoader from "@/components/Dashboard/Loader/PricingSkeletonLoader";

const UpgradePlan: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [apiPackages, setApiPackages] = useState<any[]>([]);
  const [discount, setDiscount] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoading2, setIsLoading2] = useState(true);

  const planFeatures: string[] = [
    "Auto-reply across Facebook, Instagram & WhatsApp",
    "AI-powered smart responses",
    "Negative feedback detection",
    "Analytics dashboard",
    "Team member (multi-admin) support",
    "Works across multiple platforms",
    "Manage multiple pages",
  ];

  useEffect(() => {
    getAllPackages();
    getAllDiscounts();
  }, []);

  const getAllPackages = async () => {
    try {
      const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/subscription-plans/get-all-packages-for-user`;
      const response = await axios.post(url, {}, { withCredentials: true });
      if (response.status === 200) {
        setApiPackages(response.data.filter((p: any) => p.isActive)); // only active plans
      }
    } catch (error) {
      console.error("Error fetching packages:", error);
    } finally {
      setIsLoading(false);
      setIsLoading2(false);
    }
  };

  const getAllDiscounts = async () => {
    try {
      const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/discount/get-discount`;
      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await response.json();

      if (data?.data?.length > 0) {
        // take first active discount
        const active = data.data.find((d: any) => d.isActive);
        if (active) {
          setDiscount(active.discount);
        }
        setIsLoading2(false);
      }
    } catch (err) {
      console.error("Error fetching discount:", err);
      setIsLoading2(false);
    }
  };

  const getPrice = (plan: any) => {
    let basePrice = plan.price;
    let finalPrice = basePrice;

    if (billingCycle === "yearly") {
      basePrice = plan.price * 12;
      finalPrice = basePrice;

      // Apply backend discount only for yearly
      if (discount > 0) {
        finalPrice = finalPrice - (finalPrice * discount) / 100;
      }
    } else {
      basePrice = plan.price;
      finalPrice = basePrice;

      // Apply backend discount only for yearly
      if (discount > 0) {
        finalPrice = finalPrice - (finalPrice * discount) / 100;
      }
    }

    // Apply plan-specific discount
    if (plan.isDiscountActive) {
      if (plan.discountPercentage > 0) {
        finalPrice = finalPrice - (finalPrice * plan.discountPercentage) / 100;
      } else if (plan.discountAmount > 0) {
        finalPrice = finalPrice - plan.discountAmount;
      }
    }

    const savedAmount = basePrice - finalPrice;
    const savedPercent = (savedAmount / basePrice) * 100;

    return {
      basePrice: basePrice.toFixed(2),
      finalPrice: finalPrice.toFixed(2),
      savedAmount: savedAmount.toFixed(2),
      savedPercent: savedPercent.toFixed(2),
    };
  };

  // animation
  const sectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [comments, setComments] = useState<number>(500);
  const handleCommentsChange = (value: number) => {
    if (value < 0) {
      setComments(0);
    } else {
      setComments(value);
    }
  };
  const calculateCost = () => {
    let expectedCost = 0;
    if (comments <= 0) {
      expectedCost = 0;
    } else if (comments <= 500) {
      expectedCost = 0.1;
    } else {
      expectedCost = 0.1 + (comments - 500) * 0.0002;
    }

    const serviceCharge = comments * 0.0002;
    const totalCost = expectedCost + serviceCharge;

    let businessType = "N/A";
    if (comments > 0 && comments <= 500) {
      businessType = "Small Shop";
    } else if (comments > 500 && comments <= 2000) {
      businessType = "Medium Business";
    } else if (comments > 2000 && comments <= 10000) {
      businessType = "Large Business";
    } else if (comments > 10000) {
      businessType = "Enterprise";
    }

    return {
      businessType,
      expectedCost: expectedCost.toFixed(2),
      serviceCharge: serviceCharge.toFixed(4),
      totalCost: totalCost.toFixed(2),
    };
  };

  const { businessType, expectedCost, serviceCharge, totalCost } =
    calculateCost();

  const [isLogedInCheck, setIsLogedInCheck] = useState(false);
  const [name, setName] = useState("");
  const handleChangePricing = (id: string) => {
    if (name === "true") {
      window.location.href =
        `/choose-payment-type/` + id + `?billingCycle=${billingCycle}`;
      setIsLogedInCheck(true);
    } else {
      window.location.href = "/auth/signin";
      setIsLogedInCheck(false);
    }
  };
  useEffect(() => {
    const isLogedIn = localStorage.getItem("replymasterai") || "";
    setName(isLogedIn);
    if (isLogedIn === "true") {
      setIsLogedInCheck(true);
    } else {
      setIsLogedInCheck(false);
    }
  }, [isLogedInCheck]);

  // ----------------- Pay As You Go --------------------

  const [replyCount, setReplyCount] = useState<number>(200);
  const [payAsYouGo, setPayAsYouGo] = useState(false);
  // duration must always be a valid positive integer (months)
  const [duration, setDuration] = useState<number>(1);
  // Conversion rate: 1 USD = takaToDollarRate ৳
  const takaToDollarRate = 120;
  const takaPerReply = 0.4; // base taka per reply
  // Pay-as-you-go calculator
  const calculatePayAsYouGo = () => {
    const repliesNum = Math.max(0, Math.floor(Number(replyCount) || 0));
    const durationNum = Math.max(1, Math.floor(Number(duration) || 1));
    // Price per reply (in USD)
    const dollarPerReply = 0.0033;
    // Total cost = replies × $0.0033 × duration (in months)
    const totalDollar = repliesNum * dollarPerReply * durationNum;

    return {
      totalDollar: totalDollar.toFixed(4),
      finalDollarPerReply: dollarPerReply.toFixed(4),
    };
  };

  const { totalDollar, finalDollarPerReply } = calculatePayAsYouGo();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const options = Array.from({ length: 24 }, (_, i) => (i + 1) * 200);
  const options2 = Array.from({ length: 12 }, (_, i) => i + 1);

  // --- 11.11 Offer Setup ---

  // Offer Start & End
  const OFFER_START_DATE = "November 10, 2025 20:00:00"; // 8 PM
  const OFFER_END_DATE = "November 30, 2025 20:00:00"; // 8 PM

  // Check if current time is within range
  const now = +new Date();
  const IS_OFFER_APPLICABLE =
    now >= +new Date(OFFER_START_DATE) && now <= +new Date(OFFER_END_DATE);

  const MOCK_GLOBAL_DISCOUNT = 50; // Normal yearly discount
  const OFFER_YEARLY_DISCOUNT = 50; // Discount during offer window

  const currentYearlyDiscount = IS_OFFER_APPLICABLE
    ? OFFER_YEARLY_DISCOUNT
    : MOCK_GLOBAL_DISCOUNT;

  // Utility to calculate time difference
  const calculateTimeLeft = (targetDate) => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return timeLeft;
  };
  // -------------------------
  const CountdownTimer = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));
    const [isOfferActive, setIsOfferActive] = useState(
      +new Date(targetDate) > +new Date()
    );

    useEffect(() => {
      if (!isOfferActive) return;

      const timer = setInterval(() => {
        const newTimeLeft = calculateTimeLeft(targetDate);
        setTimeLeft(newTimeLeft);
        if (
          newTimeLeft.days === 0 &&
          newTimeLeft.hours === 0 &&
          newTimeLeft.minutes === 0 &&
          newTimeLeft.seconds === 0
        ) {
          setIsOfferActive(false);
          clearInterval(timer);
        }
      }, 1000);

      return () => clearInterval(timer);
    }, [targetDate, isOfferActive]);

    const TimeSegment = ({ value, label }) => (
      <div className="flex flex-col items-center bg-white/10 backdrop-blur-sm p-2 md:p-3 rounded-lg min-w-[55px] md:min-w-[70px] shadow-lg border border-yellow-300/30">
        <span className="text-2xl md:text-4xl font-extrabold tabular-nums text-yellow-300">
          {String(value).padStart(2, "0")}
        </span>
        <span className="text-xs md:text-sm uppercase font-medium text-white opacity-90 mt-1">
          {label}
        </span>
      </div>
    );

    if (!isOfferActive) {
      return (
        <div className="text-xl md:text-3xl font-bold text-white bg-red-600 p-4 rounded-xl shadow-inner">
          Offer Expired!
        </div>
      );
    }

    return (
      <div className="flex space-x-2 md:space-x-4">
        <TimeSegment value={timeLeft.days} label="Days" />
        <TimeSegment value={timeLeft.hours} label="Hours" />
        <TimeSegment value={timeLeft.minutes} label="Mins" />
        <TimeSegment value={timeLeft.seconds} label="Secs" />
      </div>
    );
  };
  return (
    <>
      {isLogedInCheck ? (
        <> </>
      ) : (
        <>
          <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
            <div className="container mx-auto flex justify-between items-center px-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
              >
                {/* Reply Master AI
                 */}
                <img
                  src="/Logo.svg"
                  alt="Reply Master AI Logo"
                  className="w-58 h-8"
                />
              </Link>
              <Link href="/" className="text-sm  text-white hover:underline">
                Back to Home
              </Link>
            </div>
          </nav>
        </>
      )}
      <div
        ref={sectionRef}
        className="py-16 px-4 transition-all duration-700 opacity-0 translate-y-10"
        style={{
          background: "linear-gradient(135deg, #f0f9ff, #e0f2fe)",
        }}
      >
        <>
          {isLoading2 ? (
            <>
              <PricingSkeletonLoader />{" "}
            </>
          ) : (
            <>
              <div className="container mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Simple, Transparent Pricing
                </h2>
                <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
                  Choose the plan that's right for your business
                  {/* or use Pay-as-you-go */} for flexible replies.
                </p>
                {/* --- 11.11 Offer Banner (NEW) --- */}
                {IS_OFFER_APPLICABLE && (
                  <div className="mx-auto max-w-6xl relative overflow-hidden bg-purple-700 text-white rounded-2xl shadow-2xl p-6 md:p-8 mb-12 transform hover:scale-[1.01] transition-transform duration-500">
                    {/* Confetti Background */}
                    <div
                      className="absolute inset-0 opacity-10 pointer-events-none"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, #fcd34d 1px, transparent 1px), radial-gradient(circle, #fcd34d 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                        backgroundPosition: "0 0, 10px 10px",
                      }}
                    />

                    {/* Main Layout */}
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 lg:gap-12 text-center md:text-left">
                      {/* Icon + Headline */}
                      <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 lg:gap-6">
                        {/* Dynamically sized icon */}
                        <Clock
                          size={40} // base (mobile)
                          className="text-yellow-400 animate-pulse w-12 h-12 md:w-20 md:h-20 lg:w-14 lg:h-14"
                        />

                        <div>
                          <p className="text-xl md:text-3xl lg:text-4xl font-extrabold leading-tight">
                            🔥 11.11 MEGA SAVINGS EVENT!
                          </p>
                          <p className="text-base md:text-lg lg:text-xl font-semibold text-yellow-300 mt-1">
                            Get an extra discount on All Plans!
                          </p>
                          <p className="text-base font-serif text-yellow-300 mt-1">
                            Offer Ends November 30th at 8 PM
                          </p>
                        </div>
                      </div>

                      {/* Countdown */}
                      <div className="w-full md:w-auto flex justify-center md:justify-end">
                        <CountdownTimer targetDate={OFFER_END_DATE} />
                      </div>
                    </div>
                  </div>
                )}

                {/* ------------------------------- */}
                {/* Toggle Buttons */}
                <div className="flex justify-center mb-10">
                  <div className="bg-white rounded-full p-1 flex space-x-1 shadow-md border border-gray-200">
                    <button
                      onClick={() => {
                        setBillingCycle("monthly"); // <-- set billing cycle
                        setPayAsYouGo(false); // <-- turn off Pay As You Go
                      }}
                      className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base ${
                        !payAsYouGo && billingCycle === "monthly"
                          ? "bg-blue-600 text-white shadow"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      Monthly
                      <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                        Save {discount}%
                      </span>
                    </button>
                    <button
                      onClick={() => {
                        setBillingCycle("yearly");
                        setPayAsYouGo(false);
                      }}
                      className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base flex items-center ${
                        !payAsYouGo && billingCycle === "yearly"
                          ? "bg-blue-600 text-white shadow"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      Yearly
                      <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                        Save {discount}%
                      </span>
                    </button>
                    {/* Pay As You Go */}
                    {/* <button
                onClick={() => {
                  setPayAsYouGo(true);
                }}
                className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base ${
                  payAsYouGo
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Pay As You Go
              </button> */}
                  </div>
                </div>

                {/* Pricing Cards */}
                {isLoading ? (
                  <p className="text-gray-500">Loading plans...</p>
                ) : (
                  <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
                    {payAsYouGo ? (
                      <>
                        {" "}
                        <div className="w-full max-w-md mx-auto bg-white rounded-xl shadow-lg p-8 text-left">
                          <h3 className="text-2xl font-bold mb-4 text-gray-800">
                            Pay As You Go
                          </h3>
                          <div className="mb-5 relative">
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                              Select Reply Count:
                            </label>

                            {/* Dropdown button */}
                            <button
                              type="button"
                              onClick={() => {
                                setIsOpen(!isOpen);
                                if (!isOpen) setIsOpen2(false);
                              }}
                              className="w-full flex justify-between items-center border border-gray-300 rounded-lg px-4 py-2.5 bg-white text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md transition-all duration-200"
                            >
                              <span>
                                {replyCount
                                  ? `${replyCount} Replies`
                                  : "Select..."}
                              </span>

                              {/* Arrow icon */}
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={`h-5 w-5 text-gray-500 transform transition-transform duration-200 ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </button>

                            {/* Dropdown options */}
                            {isOpen && (
                              <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-[265px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-gray-100 animate-fade-in">
                                {options.map((value) => (
                                  <div
                                    key={value}
                                    onClick={() => {
                                      setReplyCount(value);
                                      setIsOpen(false);
                                    }}
                                    className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                                      replyCount === value
                                        ? "bg-blue-600 text-white"
                                        : "hover:bg-blue-100 text-gray-700"
                                    }`}
                                  >
                                    {value} Replies
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="mb-5 relative">
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                              Select Duration:
                            </label>

                            {/* Dropdown button */}
                            <button
                              type="button"
                              onClick={() => {
                                setIsOpen2(!isOpen2); // toggle this dropdown
                                if (!isOpen2) setIsOpen(false); // close the other
                              }}
                              className="w-full flex justify-between items-center border border-gray-300 rounded-lg px-4 py-2.5 bg-white text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-500 hover:shadow-md transition-all duration-200"
                            >
                              <span>
                                {duration
                                  ? `${duration} Month${
                                      duration > 1 ? "s" : ""
                                    }`
                                  : "Select..."}
                              </span>

                              {/* Arrow icon */}
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={`h-5 w-5 text-gray-500 transform transition-transform duration-200 ${
                                  isOpen2 ? "rotate-180" : ""
                                }`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </button>

                            {/* Dropdown options */}
                            {isOpen2 && (
                              <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-gray-100 animate-fade-in">
                                {options2.map((value) => (
                                  <div
                                    key={value}
                                    onClick={() => {
                                      setDuration(value);
                                      setIsOpen2(false);
                                    }}
                                    className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                                      duration === value
                                        ? "bg-blue-600 text-white"
                                        : "hover:bg-blue-100 text-gray-700"
                                    }`}
                                  >
                                    {value} Month{value > 1 ? "s" : ""}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="mt-6 bg-blue-50 p-4 rounded-lg text-gray-700">
                            <p>
                              <strong>Price per Reply:</strong>$
                              {finalDollarPerReply}
                            </p>
                            <p>
                              <strong>Total Cost:</strong>
                              {/* {totalTaka} ৳  */} ${totalDollar}
                            </p>
                          </div>

                          <button
                            onClick={() => {
                              const isLogedIn =
                                typeof window !== "undefined"
                                  ? localStorage.getItem("replymasterai") || ""
                                  : "";
                              if (isLogedIn === "true") {
                                const params = new URLSearchParams();
                                params.append("type", "payg");
                                params.append("replies", String(replyCount));
                                params.append("months", String(duration));
                                params.append(
                                  "perReplyTaka",
                                  String(finalTakaPerReply)
                                );
                                window.location.href = `/checkout?${params.toString()}`;
                              } else {
                                window.location.href = "/auth/signin";
                              }
                            }}
                            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-transform duration-300 hover:scale-105"
                          >
                            Proceed to Payment
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        {apiPackages.map((plan: any, index) => {
                          const isFree = plan.packageType === "free";

                          return (
                            <>
                              {!isFree && (
                                <div
                                  key={plan._id}
                                  className={`relative flex flex-col rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border hover:-translate-y-2 ${
                                    isFree
                                      ? "bg-blue-600 text-white border-blue-700"
                                      : "bg-white text-gray-800 border-gray-300"
                                  }`}
                                  style={{
                                    transitionDelay: `${index * 100}ms`,
                                  }}
                                >
                                  {/* Badge */}
                                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-800 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center">
                                    <Star
                                      size={14}
                                      className="mr-1 text-yellow-600"
                                    />
                                    Available
                                  </div>

                                  <div className="p-6 lg:p-8 flex flex-col flex-grow">
                                    {/* Plan Name */}
                                    <h3 className="text-2xl font-bold mb-3">
                                      {plan.packageName}
                                    </h3>

                                    {/* Description */}
                                    <p className="mb-6 h-16 text-sm">
                                      {isFree
                                        ? "Experience Reply Master AI for 14 days."
                                        : "Premium features to scale your business."}
                                    </p>

                                    {/* Price */}
                                    <div className="mb-6">
                                      {isFree ? (
                                        <span className="text-2xl font-bold">
                                          Free Trial - {plan.duration} days
                                        </span>
                                      ) : (
                                        (() => {
                                          const {
                                            basePrice,
                                            finalPrice,
                                            savedAmount,
                                            savedPercent,
                                          } = getPrice(plan);

                                          return parseInt(savedAmount) > 0 ? (
                                            <div className="flex items-center space-x-2">
                                              <span className="text-gray-400 line-through text-xl">
                                                ${basePrice}
                                              </span>
                                              <span className="text-5xl font-extrabold ">
                                                ${finalPrice}
                                              </span>
                                              <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                                                Save ${savedAmount}
                                              </span>
                                            </div>
                                          ) : (
                                            <span className="text-5xl font-extrabold">
                                              ${finalPrice}
                                            </span>
                                          );
                                        })()
                                      )}
                                    </div>

                                    <div>
                                      {" "}
                                      <h3 className="text-xl font-bold mb-3">
                                        Auto Reply :{" "}
                                        {isFree
                                          ? plan.noOfAutoReply
                                          : billingCycle === "yearly"
                                          ? plan.noOfAutoReply * 12
                                          : plan.noOfAutoReply}
                                      </h3>
                                      {/* <CheckCircle
                        size={18}
                        className="mr-2 mt-0.5 flex-shrink-0 text-green-500"
                      /> */}
                                    </div>

                                    {/* Features */}
                                    <ul className="text-left space-y-3 mb-8 flex-grow text-sm">
                                      {planFeatures.map((feature, fIndex) => (
                                        <>
                                          {" "}
                                          <li
                                            key={fIndex}
                                            className="flex items-start"
                                          >
                                            <CheckCircle
                                              size={18}
                                              className="mr-2 mt-0.5 flex-shrink-0 text-green-500"
                                            />
                                            <span>{feature}</span>
                                          </li>
                                        </>
                                      ))}
                                    </ul>

                                    {/* Button */}
                                    <button
                                      onClick={() =>
                                        handleChangePricing(plan._id)
                                      }
                                      //   href={
                                      //     `/choose-payment-type/` +
                                      //     plan._id +
                                      //     `?billingCycle=${billingCycle}`
                                      //   }
                                      className={`w-full text-center py-3 px-6 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 shadow-md hover:shadow-lg text-base ${
                                        isFree
                                          ? "bg-white text-blue-600 hover:bg-blue-50"
                                          : "bg-blue-600 text-white hover:bg-blue-700"
                                      }`}
                                    >
                                      {isFree
                                        ? "Start Free Trial"
                                        : "Choose Plan"}
                                    </button>
                                  </div>
                                </div>
                              )}
                            </>
                          );
                        })}
                      </>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </>
      </div>
    </>
  );
};

export default UpgradePlan;
