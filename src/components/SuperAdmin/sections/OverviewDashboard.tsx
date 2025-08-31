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
} from "react-icons/fa";
import { IoDocumentsOutline, IoDocumentTextOutline } from "react-icons/io5";
import { MdOutlineMarkEmailRead, MdOutlinePageview } from "react-icons/md";
import { BiSolidMessageDetail } from "react-icons/bi"; // NEW for reply icon
import { PiNotePencilFill } from "react-icons/pi"; // NEW for post icon
import SuperAdminDashboardSkeleton from "@/components/Dashboard/Loader/SuperAdminDashboardSkeleton";
import CommentsAnalysis from "../Common/CommentsAnalysis";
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
           <span className="font-semibold text-green-600">{systemMetrics.serverUptime} 

          </span> 
          </p>
          <p className="text-sm text-gray-600 mb-1">
            CPU Usage:
            <span className="font-semibold text-blue-600">{systemMetrics.cpuUsage}</span>
          </p>
          <p className="text-sm text-gray-600 mb-1">
            Memory Usage:
            <span className="font-semibold text-indigo-600">{systemMetrics.memoryUsage}</span>
          </p>
          <p className="text-sm text-gray-600 mb-1">
            DB Connections:
            <span className="font-semibold text-purple-600">{systemMetrics.dbConnections}</span>
          </p>
          <p className="text-sm text-gray-600 mb-1">
            Error Rate:
            <span className="font-semibold text-red-600">{systemMetrics.errorRate}</span>
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">
            Recent Audit Logs (Last 3)
          </h3>
          {auditLogs.slice(0,3).map(log => (
            <div key={log.id} className="mb-2 pb-2 border-b border-gray-200 last:border-b-0">
              <p className="text-sm font-medium text-gray-800">{log.action} <span className="text-xs text-gray-500">by {log.user}</span></p>
              <p className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</p>
            </div>
          ))}
          <button
            onClick={() => setActiveSection('audit-logs')}
            className="mt-2 text-sm text-indigo-600 hover:text-indigo-800"
          >
            View All Logs
          </button>
        </div>
            </div> */}
            {/* <CommentsAnalysis /> */}
          </>
        )}
      </>
    </Card>
  );
};

export default OverviewDashboard;
