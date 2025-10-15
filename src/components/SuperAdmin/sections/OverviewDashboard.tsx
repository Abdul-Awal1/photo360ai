// src/components/sections/OverviewDashboard.tsx
"use client";
import DashboardSkeleton from "@/components/Dashboard/Loader/DashboardSkeleton";
import Card from "../ui/Card";
import React, { useEffect, useState } from "react";
// import Card from '../../ui/Card';
import {
  FaUsers,
  FaRegCommentDots,
  FaExclamationTriangle,
  FaRegNewspaper,
  FaComments,
  FaUserCheck,
  FaTimesCircle,
  FaRobot,
  FaLink,
  FaTint,
} from "react-icons/fa";
import { IoDocumentsOutline, IoDocumentTextOutline } from "react-icons/io5";
import {
  MdInput,
  MdOutlineMarkEmailRead,
  MdOutlinePageview,
} from "react-icons/md";
import { BiSolidMessageDetail } from "react-icons/bi"; // NEW for reply icon
import { PiNotePencilFill } from "react-icons/pi"; // NEW for post icon
import SuperAdminDashboardSkeleton from "@/components/Dashboard/Loader/SuperAdminDashboardSkeleton";
import CommentsAnalysis from "../Common/CommentsAnalysis";
import { FaWandMagicSparkles } from "react-icons/fa6";
interface OverviewDashboardProps {
  users?: any[];
  tenants?: any[];
  systemMetrics?: any;
  auditLogs?: any[];
  setActiveSection?: (section: string) => void;
}

const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  users,
  tenants,
  systemMetrics,
  auditLogs,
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
    getSuperAdminDashboardData();
  }, []);
  const getSuperAdminDashboardData = async () => {
    // console.log("reload1", "test1");
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/super-admin/overview-data`,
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
          window.location.replace("auth/superadmin/signin");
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
  const summaries = [
    {
      title: "Facebook Summary",
      color: "from-blue-500 to-indigo-500",
      accent: "text-blue-500",
      items: [
        { icon: <FaRobot />, label: "Bot", value: 1 },
        { icon: <FaLink />, label: "Widget", value: 0 },
        { icon: <FaTint />, label: "Sequence", value: 0 },
        { icon: <MdInput />, label: "Input Flow", value: 0 },
      ],
    },
    {
      title: "WhatsApp Summary",
      color: "from-green-400 to-emerald-600",
      accent: "text-green-500",
      items: [
        { icon: <FaRobot />, label: "Bot", value: 0 },
        { icon: <FaLink />, label: "Widget", value: 0 },
        { icon: <FaTint />, label: "Sequence", value: 0 },
        { icon: <MdInput />, label: "Input Flow", value: 0 },
      ],
    },
    {
      title: "Instagram Summary",
      // Authentic Instagram gradient
      color: "from-[#F58529] via-[#DD2A7B] via-[#8134AF] to-[#515BD4]",
      accent: "text-[#DD2A7B]",
      items: [
        { icon: <FaRobot />, label: "Bot", value: 0 },
        { icon: <FaLink />, label: "Widget", value: 0 },
        { icon: <FaTint />, label: "Sequence", value: 0 },
        { icon: <MdInput />, label: "Input Flow", value: 0 },
      ],
    },
  ];
  // const [DashboardData, setDashboardData] = [
  //   {
  //     totalFbConnectedPages: 0,
  //     // totalFbComments: 10,
  //     totalFbReplies: 20,
  //     totalFbNegativeComments: 30,
  //     totalFbSlangComments: 40,

  //     // Instagram
  //     totalInstaConnectedInstaPages: 11,
  //     // totalInstaComments: 12,
  //     totalInstaReplies: 13,
  //     totalInstaNegativeComments: 14,
  //     totalInstaSlangComments: 15,

  //     // WhatsApp
  //     totalWhatsAppConnectedPages: 33,
  //     // totalWhatsAppComments: 55,
  //     totalWhatsAppReplies: 66,
  //     // totalWhatsAppNegativeComments: 44,
  //     // totalWhatsAppSlangComments: 55,

  //     // Facebook inbox
  //     totalFbInboxReplies: 5421212,
  //     // Instagram DM
  //     totalInstaInboxReplies: 54,
  //     // Combined totals
  //     totalConnectedPages: 54,
  //     totalComments: 64,
  //     totalReplies: 34,
  //     totalNegativeComments: 343,
  //     totalSlangComments: 43,
  //   },
  // ];

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Superadmin Overview
      </h2>
      <>
        {isLoading ? (
          <>
            <SuperAdminDashboardSkeleton />
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6 mb-8 ">
              {/* Total Users */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-sky-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Total Users
                  </h3>
                  <FaUsers className="w-8 h-8 text-sky-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalUsers ?? 0}
                </p>
              </div>
              {/* Active Users */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-sky-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Active Users
                  </h3>
                  <FaUserCheck className="w-8 h-8 text-sky-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalActiveUsers ?? 0}
                </p>
              </div>
              {/* Total Pages */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Total Pages
                  </h3>
                  <IoDocumentsOutline className="w-8 h-8 text-blue-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalPages ?? 0}
                </p>
              </div>
              {/* Active Pages */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Active Pages
                  </h3>
                  <IoDocumentTextOutline className="w-8 h-8 text-blue-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalActivePages ?? 0}
                </p>
              </div>
              {/* Total Post */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Total Post
                  </h3>
                  <MdOutlinePageview className="w-8 h-8 text-teal-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalPosts ?? 0}
                </p>
              </div>

              {/* Total Comments Processed */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-amber-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Total Comments Processed
                  </h3>
                  <FaRegCommentDots className="w-8 h-8 text-amber-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalComments ?? 0}
                </p>
              </div>
              {/* Total Reply */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Total Reply
                  </h3>
                  <MdOutlineMarkEmailRead className="w-8 h-8 text-teal-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalReplies ?? 0}
                </p>
              </div>
              {/* Total Detected Negative Comments */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-rose-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Total Detected Negative Comments
                  </h3>
                  <FaExclamationTriangle className="w-8 h-8 text-rose-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalNegativeComments ?? 0}
                </p>
              </div>

              {/* Total Slang */}
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                <div className="flex justify-between items-start gap-5">
                  <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                    Total Detected Slang Comments
                  </h3>
                  <FaRegNewspaper className="w-8 h-8 text-indigo-500 flex-shrink-0" />
                </div>
                <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                  {data?.totalSlangComments ?? 0}
                </p>
              </div>
            </div>
            {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-700 mb-3">
                  System Status
                </h3>
                <p className="text-sm text-gray-600 mb-1">
                  Server Uptime:
                  <span className="font-semibold text-green-600">
                    {systemMetrics.serverUptime}
                  </span>
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  CPU Usage:
                  <span className="font-semibold text-blue-600">
                    {systemMetrics.cpuUsage}
                  </span>
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  Memory Usage:
                  <span className="font-semibold text-indigo-600">
                    {systemMetrics.memoryUsage}
                  </span>
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  DB Connections:
                  <span className="font-semibold text-purple-600">
                    {systemMetrics.dbConnections}
                  </span>
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  Error Rate:
                  <span className="font-semibold text-red-600">
                    {systemMetrics.errorRate}
                  </span>
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-700 mb-3">
                  Recent Audit Logs (Last 3)
                </h3>
                {auditLogs.slice(0, 3).map((log) => (
                  <div
                    key={log.id}
                    className="mb-2 pb-2 border-b border-gray-200 last:border-b-0"
                  >
                    <p className="text-sm font-medium text-gray-800">
                      {log.action}{" "}
                      <span className="text-xs text-gray-500">
                        by {log.user}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))}
                <button
                  onClick={() => setActiveSection("audit-logs")}
                  className="mt-2 text-sm text-indigo-600 hover:text-indigo-800"
                >
                  View All Logs
                </button>
              </div>
            </div> */}

            <CommentsAnalysis />

            {/* <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
              <div className="bg-gradient-to-r from-blue-100 to-blue-300 shadow-md rounded-2xl p-6 hover:shadow-lg border border-gray-100 transition-all">
                <h2 className="text-lg font-semibold text-gray-800 mb-1 flex items-center">
                  Facebook Summary
                  <span className="text-sm text-gray-600 ml-1">
                    (Last 30 days)
                  </span>
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mb-6"></div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-white  p-6 rounded-lg shadow-sm border-l-4 border-blue-600 hover:scale-[1.02] transition-transform">
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-semibold text-gray-700">
                        Total Connected Pages
                      </h3>
                      <IoDocumentsOutline className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-4xl font-bold text-gray-900 mt-4">
                      {DashboardData.totalFbConnectedPages}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-white  p-6 rounded-lg shadow-sm border-l-4  border-blue-600 hover:scale-[1.02] transition-transform">
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-semibold text-gray-700">
                        Comments Reply
                      </h3>
                      <FaRegCommentDots className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-4xl font-bold text-gray-900 mt-4">
                      {DashboardData.totalFbReplies}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-white  p-6 rounded-lg shadow-sm border-l-4  border-blue-600 hover:scale-[1.02] transition-transform">
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-semibold text-gray-700">
                        Inbox Reply
                      </h3>
                      <FaWandMagicSparkles className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-4xl font-bold text-gray-900 mt-4">
                      {DashboardData.totalFbInboxReplies}
                    </p>
                  </div>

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
                          {DashboardData.totalFbNegativeComments}
                        </p>
                      </div>
                      <div className="flex flex-col items-center bg-blue-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-600">
                          Slang
                        </p>
                        <p className="text-3xl font-bold text-blue-600">
                          {DashboardData.totalFbSlangComments}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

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
                      {DashboardData.totalWhatsAppConnectedPages}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 hover:scale-[1.02] transition-transform">
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-semibold text-gray-700">
                        Messages Processed
                      </h3>
                      <FaRegCommentDots className="w-8 h-8 text-green-500" />
                    </div>
                    <p className="text-4xl font-bold text-gray-900 mt-4">
                      {DashboardData.totalComments}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 hover:scale-[1.02] transition-transform ">
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-semibold text-gray-700">
                        AI Reply
                      </h3>
                      <FaWandMagicSparkles className="w-8 h-8 text-green-500" />
                    </div>
                    <p className="text-4xl font-bold text-gray-900 mt-4">
                      {DashboardData.totalWhatsAppReplies}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-sm border-l-4 border-green-500  hover:scale-[1.02] transition-transform">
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
                  </div>
                </div>
              </div>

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
                      {DashboardData.totalInstaConnectedInstaPages}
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
                      {DashboardData.totalInstaReplies}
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
                      {DashboardData.totalInstaInboxReplies}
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
                          {DashboardData.totalInstaNegativeComments}
                        </p>
                      </div>
                      <div className="flex flex-col items-center bg-orange-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-600">
                          Slang
                        </p>
                        <p className="text-3xl font-bold text-[#F58529]">
                          {DashboardData.totalInstaSlangComments}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </>
        )}
      </>
    </Card>
  );
};

export default OverviewDashboard;
