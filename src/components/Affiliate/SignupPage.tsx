"use client";
import AuthPageWrapper from "./AuthPageWrapper";
import React, { useState } from "react";

interface SignupPageProps {
  onShowLogin: () => void;
  onGoHome: () => void;
  onSignupSuccess: () => void;
}
const SignupPage: React.FC<SignupPageProps> = ({
  onShowLogin,
  onGoHome,
  onSignupSuccess,
}) => {
  return (
    <AuthPageWrapper onGoHome={onGoHome}>
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-slate-200">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-2">
          Create an Affiliate Account
        </h2>
        <p className="text-center text-slate-500 mb-8">
          It's free and only takes a minute.
        </p>
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            onSignupSuccess();
          }}
        >
          <div>
            <label className="font-semibold text-slate-700" htmlFor="name">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label
              className="font-semibold text-slate-700"
              htmlFor="signup-email"
            >
              Email
            </label>
            <input
              type="email"
              id="signup-email"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              className="font-semibold text-slate-700"
              htmlFor="signup-password"
            >
              Password
            </label>
            <input
              type="password"
              id="signup-password"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Account
          </button>
        </form>
        <p className="text-center text-slate-600 mt-6">
          Already have an account?{" "}
          <button
            onClick={onShowLogin}
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </AuthPageWrapper>
  );
};
export default SignupPage;
