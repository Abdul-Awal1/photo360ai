"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";

// --- Verification Code Component ---
const VerificationComponent: React.FC = () => {
  // --- State Management ---
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // --- Error State Management ---
  const [error, setError] = useState("");

  // --- Ref for Input Focusing ---
  const codeRef = useRef<HTMLInputElement>(null);

  // --- Input Change Handler ---
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers and limit length to 6
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
    setCode(value);
    if (error) {
      setError("");
    }
  };

  // --- Form Submission Handler ---
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (code.length < 6) {
      setError("Please enter the complete 6-digit code.");
      codeRef.current?.focus();
      return;
    }

    setIsLoading(true);
    console.log("Verifying code:", code);

    // Simulate API call to verify the code
    setTimeout(() => {
      setIsLoading(false);
      // On success, you would navigate to the dashboard or next step
      console.log("Code verified successfully!");
      // For demonstration, we'll just log it. In a real app, this would redirect.
      alert("Success! Code verified.");
    }, 2000);
  };

  // --- Resend Code Handler ---
  const handleResendCode = () => {
    console.log("Resending verification code...");
    // Add logic to resend the code via API
    alert("A new verification code has been sent.");
  };

  // --- Helper function for dynamic input styling ---
  const getInputClassName = (error: string) =>
    `w-full px-4 py-2.5 border rounded-lg bg-gray-50 text-center text-2xl tracking-[1em] focus:outline-none focus:ring-2 transition-all duration-300 ${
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
              <h1 className="text-4xl font-bold mb-3">Just One More Step</h1>
              <p className="text-lg opacity-90 leading-relaxed">
                Enter the verification code sent to your email to secure your
                account.
              </p>
            </div>

            {/* --- Form Section --- */}
            <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
              <div className="max-w-md mx-auto w-full">
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold mb-2 text-gray-800">
                    Enter Verification Code
                  </h1>
                  <p className="text-gray-500">
                    A 6-digit code was sent this{" "}
                    <strong>awalabdul.aiub@gmail.com </strong> email address.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label htmlFor="verification-code" className="sr-only">
                      Verification Code
                    </label>
                    <input
                      ref={codeRef}
                      id="verification-code"
                      type="text"
                      value={code}
                      onChange={handleCodeChange}
                      placeholder="------"
                      className={getInputClassName(error)}
                      required
                    />
                    {error && (
                      <p className="text-red-600 text-xs mt-1.5 text-center">
                        {error}
                      </p>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                    >
                      {isLoading ? "Verifying..." : "Verify Account"}
                    </button>
                  </div>

                  <div className="text-center text-sm">
                    <p className="text-gray-600">
                      Didn't receive the code?{" "}
                      <button
                        type="button"
                        onClick={handleResendCode}
                        className="font-medium text-indigo-600 hover:underline"
                      >
                        Resend
                      </button>
                    </p>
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

export default VerificationComponent;
