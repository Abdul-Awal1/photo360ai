"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
// src/components/admin/sections/DashboardOverview.tsx
import Card from "@/components/SuperAdmin/ui/Card";
import { IoDocumentsOutline } from "react-icons/io5";
import { FaRegCommentDots, FaTimesCircle } from "react-icons/fa";
import { FaWandMagicSparkles } from "react-icons/fa6";
import DashboardSkeleton from "@/components/Dashboard/Loader/DashboardSkeleton";
import { HiOutlineClipboardList } from "react-icons/hi";
import CommentsAnalysis from "@/components/SuperAdmin/Common/CommentsAnalysis";
interface DashboardOverviewProps {
  pages?: any[]; // Define proper interfaces for pages, flaggedComments, recentActivities
  flaggedComments?: any[];
  recentActivities?: any[];
  setActiveSection?: (section: string) => void;
}

const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  pages,
  flaggedComments,
  recentActivities,
  setActiveSection,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({});
  useEffect(() => {
    // const email = localStorage.getItem("email") || "";
    // const email = "das014803@gmail.com";

    // if (email) {
    //   getDashboardData(email);
    // }
    getDashboardData();
  }, []);
  const getDashboardData = async () => {
    // console.log("reload1", "test1");
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/get-dashboard-info`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify({ email: email }), // body must be a JSON string
      }
    )
      .then((response) => {
        // console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          setIsLoading(false);
          // console.log("reload", data.data);
          setData(data.data);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        // console.error("Error:", error);
      });
  };
  // const [DashboardData, setDashboardData] = [
  //   {
  //     totalFbComments: 10,
  //     Instagram
  //     totalInstaComments: 12,
  //     WhatsApp
  //     totalWhatsAppComments: 55,
  //     totalWhatsAppNegativeComments: 44,
  //     totalWhatsAppSlangComments: 55,
  //     Facebook inbox
  //     Instagram DM
  //     Combined totals
  //   },
  // ];
  return (
    <Card>
      <div className="">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Dashboard Overview
        </h2>
        <>
          {isLoading ? (
            <>
              <DashboardSkeleton />
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-6">
                {/* Total Connected Pages */}
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                  <div className="flex justify-between items-start gap-5">
                    <h3 className="ttext-base font-semibold text-gray-600 whitespace-normal break-words">
                      Total Connected Pages
                    </h3>
                    <IoDocumentsOutline className="w-8 h-8 text-blue-500 flex-shrink-0" />
                  </div>
                  <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                    {data?.totalConnectedPages ?? 0}
                  </p>
                </div>

                {/* Comments Processed */}
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                  <div className="flex justify-between items-start gap-5">
                    <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                      Comments Reply (Last 30 days)
                    </h3>
                    <FaRegCommentDots className="w-8 h-8 text-purple-500 flex-shrink-0" />
                  </div>
                  <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                    {data?.totalComments ?? 0}
                  </p>
                </div>

                {/* AI Replies */}
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                  <div className="flex justify-between items-start gap-5">
                    <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                      Inbox Replies (Last 30 days)
                    </h3>
                    <FaWandMagicSparkles className="w-8 h-8 text-green-500 flex-shrink-0" />
                  </div>
                  <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                    {data?.totalReplies ?? 0}
                  </p>
                </div>

                {/* Negative Comments Flagged */}
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                  <div className="flex justify-between items-start gap-5">
                    <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                      Comments Flagged
                    </h3>
                    <FaTimesCircle className="w-8 h-8 text-red-500 flex-shrink-0" />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {/* Negative Comments */}
                    <div className="flex flex-col items-center justify-center bg-red-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-600">
                        Negative
                      </p>
                      <p className="text-3xl font-bold text-red-600 break-words">
                        {data?.totalNegativeComments ?? 0}
                      </p>
                    </div>

                    {/* Slang Comments */}
                    <div className="flex flex-col items-center justify-center bg-red-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-600">Slang</p>
                      <p className="text-3xl font-bold text-red-600 break-words">
                        {data?.totalSlangComments ?? 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Order Status
                </h2>
                {/* <a
                  href="#"
                  className="text-blue-600 hover:underline text-sm font-medium"
                >
                  Manage Orders
                </a> */}
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {/* Total Orders */}
                <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500 transition-transform hover:scale-[1.02]">
                  <div className="flex justify-between items-start">
                    <h3 className="text-base font-semibold text-gray-700">
                      Total Orders
                    </h3>
                    <HiOutlineClipboardList className="w-7 h-7 text-blue-500" />
                  </div>
                  <p className="text-4xl font-bold text-gray-900 mt-4">3</p>
                </div>

                {/* Orders Identified */}
                <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-yellow-400 transition-transform hover:scale-[1.02]">
                  <div className="flex justify-between items-start">
                    <h3 className="text-base font-semibold text-gray-700">
                      Orders Identified
                    </h3>
                    <HiOutlineClipboardList className="w-7 h-7 text-yellow-400" />
                  </div>
                  <p className="text-4xl font-bold text-gray-900 mt-4">1</p>
                </div>

                {/* Orders Processed */}
                <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-teal-500 transition-transform hover:scale-[1.02]">
                  <div className="flex justify-between items-start">
                    <h3 className="text-base font-semibold text-gray-700">
                      Orders Processed
                    </h3>
                    <HiOutlineClipboardList className="w-7 h-7 text-teal-500" />
                  </div>
                  <p className="text-4xl font-bold text-gray-900 mt-4">2</p>
                </div>

                {/* Orders Canceled */}
                <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-500 transition-transform hover:scale-[1.02]">
                  <div className="flex justify-between items-start">
                    <h3 className="text-base font-semibold text-gray-700">
                      Orders Canceled
                    </h3>
                    <HiOutlineClipboardList className="w-7 h-7 text-red-500" />
                  </div>
                  <p className="text-4xl font-bold text-gray-900 mt-4">0</p>
                </div>
              </div>

              <div className="grid grid-cols-1  md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-8 mt-8">
                {/* ================= FACEBOOK ================= */}
                <div className="bg-gradient-to-r from-blue-100 to-blue-300 shadow-md rounded-2xl p-6 hover:shadow-lg border border-gray-100 transition-all">
                  <h2 className="text-lg font-semibold text-gray-800 mb-1 flex items-center">
                    Facebook Summary
                    <span className="text-sm text-gray-600 ml-1">
                      (Last 30 days)
                    </span>
                  </h2>
                  <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mb-6"></div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Total Connected Pages */}
                    <div className="bg-gradient-to-br from-blue-50 to-white  p-6 rounded-lg shadow-sm border-l-4 border-blue-600 hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Total Connected Pages
                        </h3>
                        <IoDocumentsOutline className="w-8 h-8 text-blue-600" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalFbConnectedPages ?? 0}
                      </p>
                    </div>

                    {/* Comments Processed */}
                    <div className="bg-gradient-to-br from-blue-50 to-white  p-6 rounded-lg shadow-sm border-l-4  border-blue-600 hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Comments Reply
                        </h3>
                        <FaRegCommentDots className="w-8 h-8 text-blue-600" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalFbReplies ?? 0}
                      </p>
                    </div>

                    {/* AI Replies */}
                    <div className="bg-gradient-to-br from-blue-50 to-white  p-6 rounded-lg shadow-sm border-l-4  border-blue-600 hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Inbox Reply
                        </h3>
                        <FaWandMagicSparkles className="w-8 h-8 text-blue-600" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalFbInboxReplies ?? 0}
                      </p>
                    </div>

                    {/* Comments Flagged */}
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow-sm border-l-4  border-blue-600 hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Comments Flagged
                        </h3>
                        <FaTimesCircle className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="flex flex-col items-center bg-blue-50 rounded-lg p-3">
                          <p className="text-sm font-medium text-gray-600">
                            Negative
                          </p>
                          <p className="text-3xl font-bold text-blue-600">
                            {data?.totalFbNegativeComments ?? 0}
                          </p>
                        </div>
                        <div className="flex flex-col items-center bg-blue-50 rounded-lg p-3">
                          <p className="text-sm font-medium text-gray-600">
                            Slang
                          </p>
                          <p className="text-3xl font-bold text-blue-600">
                            {data?.totalFbSlangComments ?? 0}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ================= WHATSAPP ================= */}
                <div className="bg-gradient-to-r from-green-100 to-green-300 shadow-md rounded-2xl p-6 hover:shadow-lg border border-gray-100 transition-all">
                  <h2 className="text-lg font-semibold text-gray-800 mb-1 flex items-center">
                    WhatsApp Summary
                    <span className="text-sm text-gray-600 ml-1">
                      (Last 30 days)
                    </span>
                  </h2>
                  <div className="h-1 w-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full mb-6"></div>

                  <div className="grid grid-rows-2 gap-6">
                    <div className="bg-gradient-to-br from-green-50 to-white  p-6 rounded-lg shadow-sm border-l-4 border-green-500 hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Total Connected Numbers
                        </h3>
                        <IoDocumentsOutline className="w-8 h-8 text-green-500" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalWhatsAppConnectedPages ?? 0}
                      </p>
                    </div>

                    {/* <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 hover:scale-[1.02] transition-transform">
                              <div className="flex justify-between items-start">
                                <h3 className="text-base font-semibold text-gray-700">
                                  Messages Processed
                                </h3>
                                <FaRegCommentDots className="w-8 h-8 text-green-500" />
                              </div>
                              <p className="text-4xl font-bold text-gray-900 mt-4">
                                {DashboardData.totalComments}
                              </p>
                            </div> */}

                    <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 hover:scale-[1.02] transition-transform ">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          AI Reply
                        </h3>
                        <FaWandMagicSparkles className="w-8 h-8 text-green-500" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalWhatsAppReplies ?? 0}
                      </p>
                    </div>

                    {/* <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-green-500  hover:scale-[1.02] transition-transform">
                              <div className="flex justify-between items-start">
                                <h3 className="text-base font-semibold text-gray-700">
                                  Messages Flagged
                                </h3>
                                <FaTimesCircle className="w-8 h-8 text-green-500" />
                              </div>
                              <div className="mt-4 grid grid-cols-2 gap-4">
                                <div className="flex flex-col items-center bg-green-50 rounded-lg p-3">
                                  <p className="text-sm font-medium text-gray-600">
                                    Negative
                                  </p>
                                  <p className="text-3xl font-bold text-green-600">
                                    {DashboardData.totalNegativeComments}
                                  </p>
                                </div>
                                <div className="flex flex-col items-center bg-green-50 rounded-lg p-3">
                                  <p className="text-sm font-medium text-gray-600">
                                    Slang
                                  </p>
                                  <p className="text-3xl font-bold text-green-600">
                                    {DashboardData.totalSlangComments}
                                  </p>
                                </div>
                              </div>
                            </div> */}
                  </div>
                </div>

                {/* ================= INSTAGRAM ================= */}
                <div className="bg-gradient-to-r from-orange-100 to-orange-300 shadow-md rounded-2xl p-6 hover:shadow-lg border border-gray-100 transition-all">
                  <h2 className="text-lg font-semibold text-gray-800 mb-1 flex items-center">
                    Instagram Summary
                    <span className="text-sm text-gray-600 ml-1">
                      (Last 30 days)
                    </span>
                  </h2>
                  <div className="h-1 w-20 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] via-[#8134AF] to-[#515BD4] rounded-full mb-6"></div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-[#F58529] hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Total Connected Pages
                        </h3>
                        <IoDocumentsOutline className="w-8 h-8 text-[#F58529]" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalInstaConnectedInstaPages ?? 0}
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-lg shadow-sm border-l-4  border-[#F58529] hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Comments Reply
                        </h3>
                        <FaRegCommentDots className="w-8 h-8 text-[#F58529]" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalInstaReplies ?? 0}
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-lg shadow-sm border-l-4  border-[#F58529] hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          DM Reply
                        </h3>
                        <FaWandMagicSparkles className="w-8 h-8 text-[#F58529]" />
                      </div>
                      <p className="text-4xl font-bold text-gray-900 mt-4">
                        {data?.totalInstaInboxReplies ?? 0}
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-lg shadow-sm border-l-4  border-[#F58529] hover:scale-[1.02] transition-transform">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-semibold text-gray-700">
                          Comments Flagged
                        </h3>
                        <FaTimesCircle className="w-8 h-8 text-[#F58529]" />
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="flex flex-col items-center bg-orange-50 rounded-lg p-3">
                          <p className="text-sm font-medium text-gray-600">
                            Negative
                          </p>
                          <p className="text-3xl font-bold text-[#F58529]">
                            {data?.totalInstaNegativeComments ?? 0}
                          </p>
                        </div>
                        <div className="flex flex-col items-center bg-orange-50 rounded-lg p-3">
                          <p className="text-sm font-medium text-gray-600">
                            Slang
                          </p>
                          <p className="text-3xl font-bold text-[#F58529]">
                            {data?.totalInstaSlangComments ?? 0}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <CommentsAnalysis />
            </>
          )}
        </>
      </div>
    </Card>
  );
};

export default DashboardOverview;
