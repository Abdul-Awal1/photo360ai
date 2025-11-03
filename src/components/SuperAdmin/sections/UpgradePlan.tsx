"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, CheckCircle } from "lucide-react";
import Link from "next/link";
import axios from "axios";

const UpgradePlan: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [apiPackages, setApiPackages] = useState<any[]>([]);
  const [discount, setDiscount] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const planFeatures: string[] = [
    "Auto-reply to comments",
    "Negative feedback detection",
    "Real-time notifications",
    "Limited AI responses",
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
      }
    } catch (err) {
      console.error("Error fetching discount:", err);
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
      basePrice: basePrice.toFixed(0),
      finalPrice: finalPrice.toFixed(0),
      savedAmount: savedAmount.toFixed(0),
      savedPercent: savedPercent.toFixed(0),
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
  return (
    <>
      {isLogedInCheck ? (
        <> </>
      ) : (
        <>
          {" "}
          <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
            <div className="container mx-auto flex justify-between items-center px-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300">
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
        }}>
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Choose the plan that's right for your business and start automating
            your Facebook engagement today.
          </p>

          {/* Toggle Buttons */}
          <div className="flex justify-center mb-10">
            <div className="bg-white rounded-full p-1 flex space-x-1 shadow-md border border-gray-200">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base ${
                  billingCycle === "monthly"
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-700 hover:bg-gray-100"
                }`}>
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base flex items-center ${
                  billingCycle === "yearly"
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-700 hover:bg-gray-100"
                }`}>
                Yearly
                <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                  Save {discount}%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          {isLoading ? (
            <p className="text-gray-500">Loading plans...</p>
          ) : (
            <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
              {apiPackages.map((plan: any, index) => {
                const isFree = plan.packageType === "free";

                return (
                  <div
                    key={plan._id}
                    className={`relative flex flex-col rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border hover:-translate-y-2 ${
                      isFree
                        ? "bg-blue-600 text-white border-blue-700"
                        : "bg-white text-gray-800 border-gray-300"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}>
                    {/* Badge */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-800 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center">
                      <Star size={14} className="mr-1 text-yellow-600" />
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
                            <li key={fIndex} className="flex items-start">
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
                        onClick={() => handleChangePricing(plan._id)}
                        //   href={
                        //     `/choose-payment-type/` +
                        //     plan._id +
                        //     `?billingCycle=${billingCycle}`
                        //   }
                        className={`w-full text-center py-3 px-6 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 shadow-md hover:shadow-lg text-base ${
                          isFree
                            ? "bg-white text-blue-600 hover:bg-blue-50"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}>
                        {isFree ? "Start Free Trial" : "Choose Plan"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default UpgradePlan;
