"use client";
import Card from "../ui/Card";
import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
const colors = [
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff7300",
  "#a4de6c",
  "#d0ed57",
  "#8dd1e1",
  "#83a6ed",
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff7300",
];

const dummyCommentTrends = Array.from({ length: 30 }, (_, i) => {
  return {
    date: ` ${i + 1}`, // could also be real dates like
    comments: Math.floor(Math.random() * 5000) + 500,
  };
});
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

const CommentsAnalysis: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({});
  const [selectedPage, setSelectedPage] = useState<string>("all");
  useEffect(() => {
    // const email = localStorage.getItem("email") || "";
    // const email = "das014803@gmail.com";
    // if (email) {
    //   getDashboardData(email);
    // }
    // getSuperAdminDashboardData();
  }, []);
  // const getSuperAdminDashboardData = async () => {
  //   // console.log("reload1", "test1");
  //   fetch(
  //     `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/super-admin/overview-data`,
  //     {
  //       method: "POST",
  //       credentials: "include", // correct placement
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       // body: JSON.stringify({ email: email }), // body must be a JSON string
  //     }
  //   )
  //     .then((response) => {
  //       // console.log("reload", response);
  //       return response.json();
  //     })
  //     .then((data) => {
  //       if (data.status === 410) {
  //         localStorage.clear();
  //         window.location.replace("auth/superadmin/signin");
  //       } else {
  //         setIsLoading(false);
  //         // console.log("reload", data.data);
  //         setData(data.data);
  //       }
  //     })
  //     .catch((error) => {
  //       setIsLoading(false);
  //       // console.error("Error:", error);
  //     });
  // };

  const commentTrends = dummyCommentTrends;
  const sentimentRatio = dummySentimentRatio;

  const pages = Array.isArray(data?.pages) ? data.pages : [];
  const pageOptions = ["all", ...pages];

  const formatPageOption = (p: any) =>
    typeof p === "string" || typeof p === "number"
      ? String(p)
      : JSON.stringify(p);

  // Exclude "day" key
  const monthKeys = Object.keys(commentTrends[0] || {}).filter(
    (key) => key !== "day"
  );

  return (
    <>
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
              data={dummyCommentTrends}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorComments" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="comments"
                stroke="#8884d8"
                strokeWidth={2}
                fill="url(#colorComments)"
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
                  const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                  const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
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
                    fill={colors[index % colors.length]}
                    stroke={colors[index % colors.length]}
                    className="focus:outline-none"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
};

export default CommentsAnalysis;
