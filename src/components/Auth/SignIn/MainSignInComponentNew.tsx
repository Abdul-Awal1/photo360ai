"use client";
import React, { useState, useRef } from "react";
import { EyeOff, Eye } from "lucide-react";
import Link from "next/link";
// --- Main Sign-In Component ---
const MainSignInComponentRM: React.FC = () => {
  // --- State Management ---
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // --- Error State Management ---
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  // --- Refs for Input Focusing ---
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // --- Validation Pattern ---
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // --- Input Change Handlers ---
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: "" }));
    }
  };

  // --- Form Submission Handler ---
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = { email: "", password: "" };
    let firstErrorRef: React.RefObject<HTMLInputElement> | null = null;

    if (!email.trim()) {
      newErrors.email = "Email is required.";
      if (!firstErrorRef) firstErrorRef = emailRef;
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address.";
      if (!firstErrorRef) firstErrorRef = emailRef;
    }

    if (!password) {
      newErrors.password = "Password is required.";
      if (!firstErrorRef) firstErrorRef = passwordRef;
    }

    setErrors(newErrors);

    if (firstErrorRef) {
      firstErrorRef.current?.focus();
      return;
    }

    setIsLoading(true);
    console.log("Form Submitted:", { email, password });

    // Simulate API call for sign-in
    setTimeout(() => {
      setIsLoading(false);
      console.log("Sign in successful!");
      // Here you would typically handle routing or state changes upon successful login
    }, 2000);
  };

  // --- Helper function for dynamic input styling ---
  const getInputClassName = (error: string) =>
    `w-full px-4 py-2.5 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 transition-all duration-300 ${
      error
        ? "border-red-500 focus:ring-red-500/50"
        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/50"
    }`;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* --- Navigation Bar --- */}

      <nav className="gradient-bg-hero shadow-sm py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl md:text-sm lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            {/* <img src="/images/rm.png" alt="Logo" className="w-100 h-20" /> */}
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-36 sm:w-56 sm:h-8"
            />
          </Link>
          <Link
            href="/auth/signup"
            className="text-xs sm:text-sm text-white hover:underline"
          >
            Don't have an account? <span className="font-bold">Sign Up</span>
          </Link>
        </div>
      </nav>

      {/* --- Main Content --- */}
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-6xl mx-auto">
          <div className="bg-white shadow-lg rounded-2xl md:grid md:grid-cols-12 overflow-hidden">
            {/* --- Decorative Side Panel --- */}
            <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-12 gradient-bg-hero text-white text-center">
              <img
                src="/Icon_W.svg"
                alt="Reply Master Icon"
                className="w-32 h-32 mb-6 opacity-90"
              />
              <h1 className="text-4xl font-bold mb-3">Welcome Back!</h1>
              <p className="text-lg opacity-90 leading-relaxed">
                Sign in to access your dashboard and continue managing your
                automations.
              </p>
            </div>

            {/* --- Sign-In Form Section --- */}
            <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
              <div className="max-w-md mx-auto w-full">
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold mb-2 text-gray-800">
                    Sign in to your account
                  </h1>
                  <p className="text-gray-500">Let's get you back to work!</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      ref={emailRef}
                      id="email"
                      type="email"
                      value={email}
                      onChange={handleEmailChange}
                      placeholder="you@example.com"
                      className={getInputClassName(errors.email)}
                      required
                    />
                    {errors.email && (
                      <p className="text-red-600 text-xs mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex justify-between items-center">
                      <label
                        htmlFor="password"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Password
                      </label>
                      <a
                        href="/auth/forgotPassword/emailVerification"
                        className="text-xs text-indigo-600 hover:underline"
                      >
                        Forgot password?
                      </a>
                    </div>
                    <div className="relative">
                      <input
                        ref={passwordRef}
                        id="password"
                        type={isPasswordHidden ? "password" : "text"}
                        value={password}
                        onChange={handlePasswordChange}
                        placeholder="Enter your password"
                        className={getInputClassName(errors.password)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setIsPasswordHidden(!isPasswordHidden)}
                        className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600 transition-colors"
                      >
                        {isPasswordHidden ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-red-600 text-xs mt-1.5">
                        {errors.password}
                      </p>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                    >
                      {isLoading ? "Signing In..." : "Sign In"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainSignInComponentRM;
