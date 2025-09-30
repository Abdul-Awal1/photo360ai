"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, CheckCircle } from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { RiFileListLine, RiPagesLine, RiVipCrownFill } from "react-icons/ri";
import { FiInbox } from "react-icons/fi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const UpgradePlan: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [apiPackages, setApiPackages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const planFeatures: string[] = [
    "Auto-reply to comments",
    "Negative feedback detection",
    "Real-time notifications",
    "Limited AI responses",
  ];

  useEffect(() => {
    getAllPackages();
  }, []);

  const getAllPackages = async () => {
    try {
      const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/subscription-plans/get-all-packages`;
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

  const getPrice = (plan: any) => {
    let price = plan.price;

    if (billingCycle === "yearly") {
      price = price * 12 * 0.8;
    }

    if (plan.isDiscountActive) {
      if (plan.discountPercentage > 0) {
        price = price - (price * plan.discountPercentage) / 100;
      } else if (plan.discountAmount > 0) {
        price = price - plan.discountAmount;
      }
    }

    return price.toFixed(0);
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

  // -------------------- Navbar Items Starts ------------
  const navItems = [
    {
      name: "Overview",
      section: "overview",
      icon: <RiDashboardLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Packages",
      section: "packages",
      icon: <RiBankCardLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "User Management",
      section: "users",
      icon: <RiUserSettingsLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Blog",
      section: "blog",
      icon: <RiArticleLine className="w-5 h-5 mr-3" />,
    },
    ,
    // {
    //   name: "System Monitoring",
    //   section: "monitoring",
    //   icon: <RiComputerLine className="w-5 h-5 mr-3" />,
    // },

    {
      name: "Contact Us",
      section: "contactus",
      icon: <RiPhoneLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Promotion",
      section: "promotion",
      icon: <RiGiftLine className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Audit Logs",
    //   section: "audit-logs",
    //   icon: <RiFileList3Line className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Security Center",
    //   section: "security",
    //   icon: <RiShieldUserLine className="w-5 h-5 mr-3" />,
    // },
    {
      name: "Pages",
      section: "pages",
      icon: <RiPagesLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Posts",
      section: "posts",
      icon: <RiFileListLine className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Comments",
    //   section: "comments",
    //   icon: <RiMessage2Line className="w-5 h-5 mr-3" />,
    // },

    // {
    //   name: "Announcements",
    //   section: "announcements",
    //   icon: <RiMegaphoneLine className="w-5 h-5 mr-3" />,
    // },
    {
      name: "Upgrade Plan",
      section: "upgrade_plan",
      icon: <RiVipCrownFill className="w-5 h-5 mr-3" />,
    },
    {
      name: "Inbox Automation",
      section: "inbox_automation",
      icon: <FiInbox className="w-5 h-5 mr-3" />,
    },

    {
      name: "Whatsapp Automation",
      section: "whatsapp_automation",
      icon: <FaWhatsapp className="w-5 h-5 mr-3" />,
    },
    {
      name: "Instagram Post Automation",
      section: "instagram_post_automation",
      icon: <FaInstagram className="w-5 h-5 mr-3" />,
    },
    {
      name: "Instagram Inbox Automation",
      section: "instagram_inbox_automation",
      icon: <FaInstagram className="w-5 h-5 mr-3" />,
    },
  ];

  //--------------------- Navbar Items Ends -------------

  return (
    <div
      ref={sectionRef}
      className="py-16 px-4 transition-all duration-700 opacity-0 translate-y-10"
      style={{
        background: "linear-gradient(135deg, #f0f9ff, #e0f2fe)",
      }}
    >
      <div className="container mx-auto">
        <div className="grid xl:grid-cols-3 gap-10 mb-12">
          <div className="xl:col-span-2 text-center xl:mt-52">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the plan that's right for your business and start
              automating your Facebook engagement today.
            </p>
          </div>
          {/* --- Right Column: Calculator --- */}
          <div className="lg:col-span-1 mx-auto xl:w-full ">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center md:text-left">
                Estimate Your Cost
              </h3>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="comments"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Comments per Month
                  </label>
                  <input
                    type="number"
                    id="comments"
                    value={comments}
                    onChange={(e) =>
                      handleCommentsChange(parseInt(e.target.value, 10) || 0)
                    }
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="e.g., 500"
                  />
                  <input
                    type="range"
                    min="0"
                    max="50000"
                    step="100"
                    value={comments}
                    onChange={(e) =>
                      handleCommentsChange(parseInt(e.target.value, 10))
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-4 accent-blue-600"
                  />
                </div>

                <div className="overflow-x-auto pt-4">
                  <table className="w-full text-sm text-left text-gray-600">
                    <tbody>
                      <tr className="border-b">
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                        >
                          Business Type
                        </th>
                        <td className="px-4 py-3 text-right">{businessType}</td>
                      </tr>
                      <tr className="border-b">
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                        >
                          Comments/Month
                        </th>
                        <td className="px-4 py-3 text-right">
                          {comments.toLocaleString()}
                        </td>
                      </tr>
                      <tr className="border-b">
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                        >
                          Expected Cost (USD)
                        </th>
                        <td className="px-4 py-3 text-right">
                          ${expectedCost}
                        </td>
                      </tr>
                      <tr className="border-b">
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                        >
                          Service Charge (USD)
                        </th>
                        <td className="px-4 py-3 text-right">
                          ${serviceCharge}
                        </td>
                      </tr>
                      <tr className="bg-blue-50">
                        <th
                          scope="row"
                          className="px-4 py-4 font-bold text-gray-900 whitespace-nowrap text-base"
                        >
                          Total Estimated Cost
                        </th>
                        <td className="px-4 py-4 text-right font-bold text-gray-900 text-base">
                          ${totalCost}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          {/* Toggle Buttons */}
          <div className="flex justify-center mb-10">
            <div className="bg-white rounded-full p-1 flex space-x-1 shadow-md border border-gray-200">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base transition-colors duration-300 ${
                  billingCycle === "monthly"
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base flex items-center transition-colors duration-300 ${
                  billingCycle === "yearly"
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Yearly
                <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          {isLoading ? (
            <p className="text-gray-500">Loading plans...</p>
          ) : (
            <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
              {apiPackages.map((plan: any, index) => {
                const isFree = plan.packageType === "free";

                return (
                  <div
                    key={plan._id}
                    className={`relative flex flex-col rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border hover:-translate-y-2 w-full sm:w-auto sm:max-w-xs ${
                      isFree
                        ? "bg-blue-600 text-white border-blue-700"
                        : "bg-white text-gray-800 border-gray-300"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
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
                      <p
                        className={`mb-6 h-12 text-sm ${
                          isFree ? "text-blue-100" : "text-gray-600"
                        }`}
                      >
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
                          <span className="text-5xl font-extrabold">
                            ${getPrice(plan)}
                          </span>
                        )}
                        {!isFree && (
                          <span
                            className={`text-sm ${
                              isFree ? "text-blue-200" : "text-gray-500"
                            }`}
                          >
                            /{billingCycle === "monthly" ? "mo" : "yr"}
                          </span>
                        )}
                      </div>

                      {/* Features */}
                      <ul className="text-left space-y-3 mb-8 flex-grow text-sm">
                        {planFeatures.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-start">
                            <CheckCircle
                              size={18}
                              className={`mr-2 mt-0.5 flex-shrink-0 ${
                                isFree ? "text-green-300" : "text-green-500"
                              }`}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Button */}
                      <a
                        href="/choose-payment-type"
                        className={`w-full mt-auto text-center py-3 px-6 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 shadow-md hover:shadow-lg text-base ${
                          isFree
                            ? "bg-white text-blue-600 hover:bg-blue-50"
                            : "bg-white text-gray-800 border-gray-300"
                        }`}
                      >
                        {isFree ? "Start Free Trial" : "Choose Plan"}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpgradePlan;
