"use client";
import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// --- Inlined Components to remove dependencies ---

// Placeholder for the Card component
const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-gray-50 p-4 sm:p-6 rounded-xl shadow-sm">{children}</div>
);

// Placeholder for the Skeleton Loader component
const SuperAdminDashboardSkeleton = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-lg shadow-md animate-pulse"
        >
          <div className="flex justify-between items-start">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-8 w-8 bg-gray-200 rounded-md"></div>
          </div>
          <div className="h-10 bg-gray-200 rounded w-1/2 mt-4"></div>
        </div>
      ))}
    </div>
    <div className="bg-white p-6 rounded-lg shadow-md animate-pulse h-96">
      <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
      <div className="h-72 bg-gray-200 rounded"></div>
    </div>
  </div>
);

// --- Inlined SVG Icons to remove react-icons dependency ---

const FaUsers = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-sky-500 flex-shrink-0"
  >
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  </svg>
);
const FaUserCheck = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-sky-500 flex-shrink-0"
  >
    <path d="M9 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 8c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm-6 4c.22-.72 3.31-2 6-2 2.7 0 5.8 1.29 6 2H3zm17.5-1.5l-2.5-2.5-1.41 1.41L18 16.09l-3.59-3.59L13 14l5 5 4.5-4.5z" />
  </svg>
);
const IoDocumentsOutline = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-8 h-8 text-blue-500 flex-shrink-0"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);
const IoDocumentTextOutline = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-8 h-8 text-blue-500 flex-shrink-0"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
  </svg>
);
const MdOutlinePageview = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-teal-500 flex-shrink-0"
  >
    <path d="M11.5 9C10.12 9 9 10.12 9 11.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5S12.88 9 11.5 9zM20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-8.5 11C9.01 15 7 12.99 7 10.5S9.01 6 11.5 6s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5z" />
  </svg>
);
const FaRegCommentDots = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-amber-500 flex-shrink-0"
  >
    <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm-3-3H6V9h9v2zm-2-3H6V6h7v2z" />
  </svg>
);
const MdOutlineMarkEmailRead = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-teal-500 flex-shrink-0"
  >
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2zm-4.91 5.36l-2.83 1.77c-.19.12-.43.12-.62 0l-2.83-1.77L4.4 18h15.2l-4.51-4.64z" />
  </svg>
);
const FaExclamationTriangle = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-rose-500 flex-shrink-0"
  >
    <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
  </svg>
);
const FaRegNewspaper = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-indigo-500 flex-shrink-0"
  >
    <path d="M22 3H2v18h20V3zM12 5c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm-4 14H4v-2h4v2zm0-3H4v-2h4v2zm0-3H4V9h4v2zm12 6h-8v-2h8v2zm0-3h-8v-2h8v2zm0-3h-8V9h8v2z" />
  </svg>
);

// --- Main Component ---

interface OverviewDashboardProps {
  users?: any[];
  tenants?: any[];
  systemMetrics?: any;
  auditLogs?: any[];
  setActiveSection?: (section: string) => void;
}

const COLORS = ["#00C49F", "#FF8042", "#FFBB28", "#0088FE"];

// Dummy data for chart visualization
const dummyCommentTrends = [
  { day: "Mon", may: 4000, june: 2400 },
  { day: "Tue", may: 3000, june: 1398 },
  { day: "Wed", may: 2000, june: 9800 },
  { day: "Thu", may: 2780, june: 3908 },
  { day: "Fri", may: 1890, june: 4800 },
  { day: "Sat", may: 2390, june: 3800 },
  { day: "Sun", may: 3490, june: 4300 },
];

const dummySentimentRatio = [
  { name: "Positive", value: 400 },
  { name: "Negative", value: 150 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-white/90 backdrop-blur-sm shadow-lg rounded-lg border border-gray-200">
        <p className="label font-bold text-gray-800">{`${label}`}</p>
        {payload.map((pld: any, index: number) => (
          <p
            key={index}
            style={{ color: pld.color }}
            className="intro"
          >{`${pld.name}: ${pld.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  users,
  tenants,
  systemMetrics,
  auditLogs,
  setActiveSection,
}) => {
  const [isLoading, setIsLoading] = useState(false); // Set to false to show charts with dummy data
  const [data, setData] = useState<any>({
    // Initialize with some dummy data for other fields
    totalUsers: 1250,
    totalActiveUsers: 980,
    totalPages: 50,
    totalActivePages: 42,
    totalPosts: 2300,
    totalComments: 15000,
    totalReplies: 7200,
    totalNegativeComments: 1200,
    totalSlangComments: 450,
    pages: ["Homepage", "Blog", "Contact Us"],
  });
  const [selectedPage, setSelectedPage] = useState<string>("all");

  useEffect(() => {
    // The API call is kept but won't run unless isLoading is initially true
    if (isLoading) {
      getSuperAdminDashboardData();
    }
  }, [isLoading]);

  const getSuperAdminDashboardData = async () => {
    // Set loading to true when fetching starts
    setIsLoading(true);
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/super-admin/overview-data`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
      .then((response) => response.json())
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("auth/superadmin/signin");
        } else {
          setData(data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Use dummy data for charts
  const commentTrends = dummyCommentTrends;
  const sentimentRatio = dummySentimentRatio;

  const pages = Array.isArray(data?.pages) ? data.pages : [];
  const pageOptions = ["all", ...pages];

  const formatPageOption = (p: any) =>
    typeof p === "string" || typeof p === "number"
      ? String(p)
      : JSON.stringify(p);

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Superadmin Overview
      </h2>
      {isLoading ? (
        <SuperAdminDashboardSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6 mb-8 ">
            {/* Total Users */}
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-sky-500 flex flex-col justify-between transition-transform hover:scale-[1.02] overflow-hidden">
              <div className="flex justify-between items-start gap-5">
                <h3 className="text-base font-semibold text-gray-600 whitespace-normal break-words">
                  Total Users
                </h3>
                <FaUsers />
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
                <FaUserCheck />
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
                <IoDocumentsOutline />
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
                <IoDocumentTextOutline />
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
                <MdOutlinePageview />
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
                <FaRegCommentDots />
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
                <MdOutlineMarkEmailRead />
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
                <FaExclamationTriangle />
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
                <FaRegNewspaper />
              </div>
              <p className="text-4xl font-bold text-gray-800 mt-4 break-words max-w-full">
                {data?.totalSlangComments ?? 0}
              </p>
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">
              Comments Analysis
            </h3>
            <select
              value={selectedPage}
              onChange={(e) => setSelectedPage(String(e.target.value))}
              className="border rounded-lg px-3 py-2 text-sm focus:ring focus:ring-indigo-200"
            >
              {pageOptions.map((page: any, idx: number) => (
                <option
                  key={formatPageOption(page) + idx}
                  value={formatPageOption(page)}
                >
                  {formatPageOption(page) === "all"
                    ? "All Pages"
                    : formatPageOption(page)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Comments Trend Chart - Takes more space */}
            <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-lg transition-shadow hover:shadow-2xl">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">
                Monthly Comment Trends
              </h4>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart
                  data={commentTrends}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorMay" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#8884d8"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                    <linearGradient id="colorJune" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#82ca9d"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="may"
                    stroke="#8884d8"
                    strokeWidth={2}
                    fill="url(#colorMay)"
                  />
                  <Area
                    type="monotone"
                    dataKey="june"
                    stroke="#82ca9d"
                    strokeWidth={2}
                    fill="url(#colorJune)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Sentiment Ratio Chart */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg transition-shadow hover:shadow-2xl flex flex-col items-center">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">
                Sentiment Ratio
              </h4>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={sentimentRatio}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={120}
                    innerRadius={60}
                    paddingAngle={5}
                    cornerRadius={8}
                    fill="#8884d8"
                    dataKey="value"
                    label={({
                      cx,
                      cy,
                      midAngle,
                      innerRadius,
                      outerRadius,
                      percent,
                    }) => {
                      const radius =
                        innerRadius + (outerRadius - innerRadius) * 0.5;
                      const x =
                        cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                      const y =
                        cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                      return (
                        <text
                          x={x}
                          y={y}
                          fill="white"
                          textAnchor={x > cx ? "start" : "end"}
                          dominantBaseline="central"
                          className="font-bold"
                        >
                          {`${(percent * 100).toFixed(0)}%`}
                        </text>
                      );
                    }}
                  >
                    {sentimentRatio.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke={COLORS[index % COLORS.length]}
                        className="focus:outline-none"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ paddingTop: "20px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </Card>
  );
};

export default OverviewDashboard;
