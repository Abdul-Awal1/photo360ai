"use client";
import { Download, ImageIcon, Mail } from "lucide-react";
import React, { useState } from "react";
const ResourcesPage: React.FC = () => {
  const banners = [
    {
      size: "300x250",
      img: "https://placehold.co/300x250/E0E7FF/4338CA?text=Banner",
    },
    {
      size: "728x90",
      img: "https://placehold.co/728x90/E0E7FF/4338CA?text=Leaderboard",
    },
    {
      size: "160x600",
      img: "https://placehold.co/160x600/E0E7FF/4338CA?text=Skyscraper",
    },
  ];
  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center">
          <ImageIcon className="mr-2" /> Logos & Branding
        </h3>
        <p className="text-slate-600 mb-4">
          Download our official logos. Please follow our branding guidelines
          when using them.
        </p>
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-700 font-semibold hover:bg-slate-100">
          <Download size={16} /> Download Logo Pack
        </button>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h3 className="font-bold text-lg text-slate-800 mb-4">
          Promotional Banners
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {banners.map((b) => (
            <div key={b.size}>
              <p className="font-semibold text-slate-700 mb-2">{b.size}</p>
              <img
                src={b.img}
                alt={`Banner ${b.size}`}
                className="rounded-lg border border-slate-200"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center">
          <Mail className="mr-2" /> Email Templates
        </h3>
        <p className="text-slate-600 mb-4">
          Use these proven email templates to share with your audience.
        </p>
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <p className="font-semibold text-slate-800">
            Subject: Boost your productivity with AI
          </p>
          <p className="text-sm text-slate-600 mt-2">
            Hi [Name], I wanted to share a tool I've been using called Reply
            Master AI... Just remember to replace [Your Link] with your
            affiliate link!
          </p>
        </div>
      </div>
    </div>
  );
};
export default ResourcesPage;
