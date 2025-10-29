"use client";
import React from "react";
import { ArrowLeft } from "lucide-react";
interface AuthPageWrapperProps {
  children: React.ReactNode;
  onGoHome?: () => void;
}
// --- Auth Page Components ---
const AuthPageWrapper: React.FC<AuthPageWrapperProps> = ({
  children,
  onGoHome,
}) => {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <header className="gradient-bg-hero backdrop-blur-sm sticky top-0 z-50 border-b border-slate-200">
        <nav className="container mx-auto px-6 py-4 flex justify-start items-center">
          <button
            onClick={onGoHome}
            className="flex items-center text-white font-semibold"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Affiliate Program
          </button>
        </nav>
      </header>
      <main className="flex-grow flex items-center justify-center p-6">
        {children}
      </main>
    </div>
  );
};
export default AuthPageWrapper;
