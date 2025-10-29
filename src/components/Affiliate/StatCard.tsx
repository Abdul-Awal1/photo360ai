"use client";
import React from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  isNegative?: boolean;
}
const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  change,
  isNegative = false,
}) => {
  const changeColor = isNegative ? "text-red-500" : "text-green-500";
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-500 font-medium">{title}</h3>
        <div className="text-slate-400">{icon}</div>
      </div>
      <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
      <p className={`text-sm font-medium ${changeColor}`}>
        {change} from last month
      </p>
    </div>
  );
};
export default StatCard;
