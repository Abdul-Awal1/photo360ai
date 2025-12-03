"use client";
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

const colors = ["#82ca9d", "#ff7300"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-white/90 backdrop-blur-sm shadow-lg rounded-lg border border-gray-200">
        <p className="font-bold text-gray-800">{label}</p>
        {payload.map((pld: any, index: number) => (
          <p key={index} style={{ color: pld.color }}>
            {`${pld.name}: ${pld.value}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CommentsAnalysis: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [commentTrends, setCommentTrends] = useState<any[]>([]);
  const [sentimentRatio, setSentimentRatio] = useState<any[]>([]);
  const [pages, setPages] = useState<string[]>([]);
  const [selectedPage, setSelectedPage] = useState<string>("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/get-user-dashboad-graph-data`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const result = await res.json();

        if (result.success) {
          setPages(result.pages || []);
          setCommentTrends(result.data || []);
          setSentimentRatio([
            { name: "Positive", value: result.totals?.positive || 0 },
            { name: "Negative", value: result.totals?.negative || 0 },
          ]);
        }
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const pageOptions = [{ pageId: "all", name: "All Pages" }, ...pages];

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-700">
          Comments Analysis
        </h3>
        <div className="relative">
          <select
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm focus:ring focus:ring-indigo-200 relative z-50"
          >
            {pageOptions.map((page, idx) => (
              <option key={page?.pageId} value={page?.pageId}>
                {page?.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Comments Trend Chart */}
          <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Last 30 Days Comment Trends
            </h4>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={commentTrends}>
                <defs>
                  <linearGradient
                    id="colorComments"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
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
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              Sentiment Ratio
            </h4>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={sentimentRatio}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  innerRadius={60}
                  dataKey="value"
                  label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                >
                  {sentimentRatio.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
};

export default CommentsAnalysis;
