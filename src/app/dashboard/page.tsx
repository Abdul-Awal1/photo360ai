"use client";
import React, { Suspense } from "react";

// Lazy load your Client Component
const Dashboard = React.lazy(
  () => import("../../components/Dashboard/Dashboard")
);

export default function DashboardPage() {
  return (
    <Suspense fallback={<div>Loading dashboard...</div>}>
      <Dashboard />
    </Suspense>
  );
}
