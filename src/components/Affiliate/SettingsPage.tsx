"use client";
import { Bell } from "lucide-react";
import React, { useState } from "react";
const SettingsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl border border-slate-200">
        <h3 className="font-bold text-lg text-slate-800 mb-6">
          Profile Information
        </h3>
        <form className="space-y-4">
          <div>
            <label
              className="font-semibold text-slate-700"
              htmlFor="settings-name"
            >
              Full Name
            </label>
            <input
              type="text"
              id="settings-name"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg"
              defaultValue="John Doe"
            />
          </div>
          <div>
            <label
              className="font-semibold text-slate-700"
              htmlFor="settings-email"
            >
              Email
            </label>
            <input
              type="email"
              id="settings-email"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg"
              defaultValue="affiliate@example.com"
            />
          </div>
          <div className="text-right">
            <button
              type="submit"
              className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
      <div className="bg-white p-8 rounded-xl border border-slate-200">
        <h3 className="font-bold text-lg text-slate-800 mb-6">
          Change Password
        </h3>
        <form className="space-y-4">
          <div>
            <label
              className="font-semibold text-slate-700"
              htmlFor="current-password"
            >
              Current Password
            </label>
            <input
              type="password"
              id="current-password"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label
              className="font-semibold text-slate-700"
              htmlFor="new-password"
            >
              New Password
            </label>
            <input
              type="password"
              id="new-password"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="text-right">
            <button
              type="submit"
              className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
      <div className="bg-white p-8 rounded-xl border border-slate-200">
        <h3 className="font-bold text-lg text-slate-800 mb-6 flex items-center">
          <Bell className="mr-2" /> Notification Settings
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-slate-800">
                New Referral Signup
              </p>
              <p className="text-sm text-slate-500">
                Get an email when someone signs up using your link.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                value=""
                className="sr-only peer"
                defaultChecked
              />
              <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-slate-800">
                Monthly Payout Summary
              </p>
              <p className="text-sm text-slate-500">
                Receive a summary of your earnings and payouts each month.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                value=""
                className="sr-only peer"
                defaultChecked
              />
              <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SettingsPage;
