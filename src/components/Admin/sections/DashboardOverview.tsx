"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
// src/components/admin/sections/DashboardOverview.tsx
import Card from "@/components/SuperAdmin/ui/Card";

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
  const [data, setData] = useState({});
  useEffect(() => {
    const fb_user_email = localStorage.getItem("fb_user_email") || "";

    if (fb_user_email) {
      getDashboardData(fb_user_email);
    }
  }, []);
  const getDashboardData = async (email: String) => {
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/get-dashboard-info`,
      {
        method: "POST",
        //credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }), // body must be a JSON string
      }
    )
      .then((response) => {
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        console.log("reload", data.data);
        setData(data.data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          <p className="text-4xl font-extrabold">{data?.totalConnectedPages}</p>
          <p className="text-sm">Total Connected Pages</p>
        </div>
        <div className="bg-green-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          <p className="text-4xl font-extrabold">{data?.totalReplies}</p>
          <p className="text-sm">AI Replies (Last 7d)</p>
        </div>
        <div className="bg-purple-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          <p className="text-4xl font-extrabold">{data?.totalComments}</p>
          <p className="text-sm">Comments Processed (Last 7d)</p>
        </div>
        <div className="bg-red-500 text-white p-5 rounded-lg shadow-lg flex flex-col items-center justify-center">
          <p className="text-4xl font-extrabold">
            {data?.totalNegativeComments}
          </p>
          <p className="text-sm">Negative Comments Flagged</p>
        </div>
      </div>

      {/* <h3 className="text-xl font-semibold text-gray-700 mb-4">
        Recent Activity
      </h3>
      <div className="bg-gray-50 p-4 rounded-lg h-64 overflow-y-auto border border-gray-200">
        <div className="mb-3 pb-3 border-b border-gray-200 last:border-b-0">
          <p className="text-sm font-medium text-gray-800"></p>
          <p className="text-xs text-gray-500"></p>
        </div>

        <p className="text-gray-500 text-center py-10">No recent activity.</p>
      </div> */}

      {/* <h3 className="text-xl font-semibold text-gray-700 mt-8 mb-4">Pages Overview</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
     
        <button
          
          className="bg-gray-100 border-2 border-dashed border-gray-300 text-gray-600 p-5 rounded-lg shadow-inner flex flex-col items-center justify-center hover:border-indigo-400 hover:text-indigo-600 transition duration-200 ease-in-out"
        >
          <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span className="font-semibold">Connect New Page</span>
        </button>
      </div> */}
    </Card>
  );
};

export default DashboardOverview;
