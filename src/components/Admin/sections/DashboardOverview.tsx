"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
// src/components/admin/sections/DashboardOverview.tsx
import Card from "@/components/SuperAdmin/ui/Card";
import { IoDocumentsOutline } from "react-icons/io5";
import { FaRegCommentDots, FaTimesCircle } from "react-icons/fa";
import { FaWandMagicSparkles } from "react-icons/fa6";
import DashboardSkeleton from "@/components/Dashboard/Loader/DashboardSkeleton";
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
                      Comments Processed (7d)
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
                      AI Replies (7d)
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
                        {/* {data?.totalNegativeComments ?? 0} */}24
                      </p>
                    </div>

                    {/* Slang Comments */}
                    <div className="flex flex-col items-center justify-center bg-red-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-600">Slang</p>
                      <p className="text-3xl font-bold text-red-600 break-words">
                        {/* {data?.totalSlangComments ?? 0} */}12
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="">
                <h2 className="text-2xl font-bold text-gray-800  mt-5">
                  facebook Overview
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-6 mt-10">
                  {/* Total Connected Pages */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="ttext-base font-semibold text-gray-600 whitespace-normal break-words">
                        Total Connected Pages
                      </h3>
                      <IoDocumentsOutline className="w-8 h-8 text-blue-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalConnectedPages ?? 0} */}24
                    </p>
                  </div>

                  {/* Comments Processed */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                        Comments Processed (30 days)
                      </h3>
                      <FaRegCommentDots className="w-8 h-8 text-purple-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalComments ?? 0} */}24
                    </p>
                  </div>

                  {/* AI Replies */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                        AI Replies (30 days)
                      </h3>
                      <FaWandMagicSparkles className="w-8 h-8 text-green-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalReplies ?? 0} */}24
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
                          {/* {data?.totalNegativeComments ?? 0} */}24
                        </p>
                      </div>

                      {/* Slang Comments */}
                      <div className="flex flex-col items-center justify-center bg-red-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-600">
                          Slang
                        </p>
                        <p className="text-3xl font-bold text-red-600 break-words">
                          {/* {data?.totalSlangComments ?? 0} */}12
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-2xl font-bold text-gray-800  mt-10">
                  WhatsApp Overview
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-6 mt-10">
                  {/* Total Connected Pages */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="ttext-base font-semibold text-gray-600 whitespace-normal break-words">
                        Total Connected Pages
                      </h3>
                      <IoDocumentsOutline className="w-8 h-8 text-blue-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalConnectedPages ?? 0} */}24
                    </p>
                  </div>

                  {/* Comments Processed */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                        Comments Processed (30 days)
                      </h3>
                      <FaRegCommentDots className="w-8 h-8 text-purple-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalComments ?? 0} */}24
                    </p>
                  </div>

                  {/* AI Replies */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                        AI Replies (30 days)
                      </h3>
                      <FaWandMagicSparkles className="w-8 h-8 text-green-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalReplies ?? 0} */}24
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
                          {/* {data?.totalNegativeComments ?? 0} */}24
                        </p>
                      </div>

                      {/* Slang Comments */}
                      <div className="flex flex-col items-center justify-center bg-red-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-600">
                          Slang
                        </p>
                        <p className="text-3xl font-bold text-red-600 break-words">
                          {/* {data?.totalSlangComments ?? 0} */}12
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-2xl font-bold text-gray-800  mt-10">
                  Instagram Overview
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-6 mt-10">
                  {/* Total Connected Pages */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="ttext-base font-semibold text-gray-600 whitespace-normal break-words">
                        Total Connected Pages
                      </h3>
                      <IoDocumentsOutline className="w-8 h-8 text-blue-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalConnectedPages ?? 0} */}24
                    </p>
                  </div>

                  {/* Comments Processed */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                        Comments Processed (30 days)
                      </h3>
                      <FaRegCommentDots className="w-8 h-8 text-purple-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalComments ?? 0} */}24
                    </p>
                  </div>

                  {/* AI Replies */}
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
                    <div className="flex justify-between items-start gap-5">
                      <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                        AI Replies (30 days)
                      </h3>
                      <FaWandMagicSparkles className="w-8 h-8 text-green-500 flex-shrink-0" />
                    </div>
                    <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                      {/* {data?.totalReplies ?? 0} */}24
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
                          {/* {data?.totalNegativeComments ?? 0} */}24
                        </p>
                      </div>

                      {/* Slang Comments */}
                      <div className="flex flex-col items-center justify-center bg-red-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-600">
                          Slang
                        </p>
                        <p className="text-3xl font-bold text-red-600 break-words">
                          {/* {data?.totalSlangComments ?? 0} */}12
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      </div>
    </Card>
  );
};

export default DashboardOverview;
