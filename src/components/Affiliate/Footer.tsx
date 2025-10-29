// --- Footer Component ---
"use client";
import React from "react";
const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 border-t border-slate-200">
      <div className="container mx-auto px-6 py-8 text-center text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} Reply Master AI. All Rights
          Reserved.
        </p>
        <div className="flex justify-center space-x-6 mt-4">
          <a href="#" className="hover:text-slate-900">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-slate-900">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
