"use client";
import React, { useState, useEffect } from "react";
const AuthPage = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
      <div className="w-full max-w-4xl mx-auto p-4">
        <div className="bg-white rounded-2xl shadow-xl flex overflow-hidden">
          <div className="w-full md:w-1/2 p-8 md:p-12">
            <div className="w-full">
              <div className="flex border-b border-gray-200 mb-8">
                <button
                  onClick={() => setIsSignIn(true)}
                  className={`w-1/2 py-3 text-center font-semibold transition ${
                    isSignIn
                      ? "text-violet-600 border-b-2 border-violet-600"
                      : "text-gray-500"
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsSignIn(false)}
                  className={`w-1/2 py-3 text-center font-semibold transition ${
                    !isSignIn
                      ? "text-violet-600 border-b-2 border-violet-600"
                      : "text-gray-500"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {isSignIn ? (
                <form>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Welcome Back!
                  </h2>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="mb-6">
                    <div className="flex justify-between">
                      <label className="block text-gray-700 font-medium mb-2">
                        Password
                      </label>
                      <a
                        href="#"
                        className="text-sm text-violet-600 hover:underline"
                      >
                        Forgot?
                      </a>
                    </div>
                    <input
                      type="password"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="••••••••"
                    />
                  </div>
                  <button className="w-full cta-button font-bold py-3 rounded-lg text-lg">
                    Sign In
                  </button>
                </form>
              ) : (
                <form>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Create an Account
                  </h2>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="Create a strong password"
                    />
                  </div>
                  <button className="w-full cta-button font-bold py-3 rounded-lg text-lg">
                    Sign Up
                  </button>
                </form>
              )}
            </div>
          </div>
          <div className="w-1/2 hidden md:block bg-gradient-to-br from-violet-600 to-pink-500 p-12 text-white flex flex-col justify-center">
            <div>
              <h1 className="text-3xl font-bold">
                Start your journey with us.
              </h1>
              <p className="mt-4 opacity-80">
                Automate your social media and unlock your growth potential.
                Join today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AuthPage;
