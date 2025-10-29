"use client";
import React, { useState } from "react";
import AuthPageWrapper from "./AuthPageWrapper";
interface LoginPageProps {
  onShowSignup: () => void;
  onGoHome: () => void;
  onLoginSuccess: () => void;
}
const LoginPage: React.FC<LoginPageProps> = ({
  onShowSignup,
  onGoHome,
  onLoginSuccess,
}) => {
  return (
    <AuthPageWrapper onGoHome={onGoHome}>
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-slate-200">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-2">
          Affiliate Login
        </h2>
        <p className="text-center text-slate-500 mb-8">
          Welcome back! Please enter your details.
        </p>
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            onLoginSuccess();
          }}
        >
          <div>
            <label className="font-semibold text-slate-700" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="you@example.com"
              defaultValue="affiliate@example.com"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-700" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full mt-2 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="••••••••"
              defaultValue="password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign In
          </button>
        </form>
        <p className="text-center text-slate-600 mt-6">
          Don't have an account?{" "}
          <button
            onClick={onShowSignup}
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign Up
          </button>
        </p>
      </div>
    </AuthPageWrapper>
  );
};
export default LoginPage;
