"use client";
import React, { Suspense } from "react";

// Full-width loader component
const FullPageLoader = () => (
  <div className="fixed top-0 left-0 w-full h-1 bg-indigo-100 z-[9999]">
    <div className="relative w-full h-full overflow-hidden">
      <div className="loader-bar"></div>
    </div>
  </div>
);

// Lazy load your Client Component
const Dashboard = React.lazy(
  () => import("../../components/Dashboard/Dashboard")
);

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div>
          <FullPageLoader />
        </div>
      }
    >
      <Dashboard />
    </Suspense>
  );
}
