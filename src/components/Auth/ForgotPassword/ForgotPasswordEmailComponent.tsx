"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ForgotPasswordEmailComponent: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();
  const [error, setError] = useState("");

  const emailRef = useRef<HTMLInputElement>(null);

  // --- Validation Pattern ---
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (error) {
      setError("");
    }
  };

  const navigateToVerificationCode = () => {
    // console.log("Response data111111111111111:");
    router.push("/auth/forgotPassword/verificationCode");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email is required.");
      emailRef.current?.focus();
      return;
    } else if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      emailRef.current?.focus();
      return;
    }

    setIsLoading(true);
    // console.log("Password reset requested for:", email);

    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/check-user-exists`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }
    )
      .then(async (response) => {
        // console.log("Response object:", response);
        const data = await response.json();
        // console.log("Response data:", data);
        if (data.status === 200) {
          localStorage.setItem("forgetPasswordEmail", email);
          navigateToVerificationCode();
          // console.log("Response data:222222222222222222", data);
          toast.success(data.message || "User found!");
        } else if (data.status === 400) {
          toast.error(data.message || "Invalid input provided.");
        } else if (data.status === 404) {
          toast.error(data.message || "User not found!");
        } else {
          toast.error(data.message || "Something went wrong.");
        }

        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        toast.error(error.message || "Request failed!");
      });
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
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-36 sm:w-56 sm:h-8"
            />
          </Link>
          <Link
            href="/auth/signin"
            className="text-xs sm:text-sm text-white hover:underline"
          >
            Remember your password? <span className="font-bold">Sign In</span>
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
              <h1 className="text-4xl font-bold mb-3">Forgot Password?</h1>
              <p className="text-lg opacity-90 leading-relaxed">
                No worries! Enter your email and we'll send you a code to reset
                it.
              </p>
            </div>

            {/* --- Form Section --- */}
            <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
              <div className="max-w-md mx-auto w-full">
                {isSubmitted ? (
                  <div className="text-center">
                    <h1 className="text-3xl font-bold mb-2 text-gray-800">
                      Check your email
                    </h1>
                    <p className="text-gray-600 mb-6">
                      We've sent a password reset code to{" "}
                      <span className="font-semibold text-gray-800">
                        {email}
                      </span>
                      .
                    </p>
                    <p className="text-gray-500 text-sm">
                      Please check your inbox and spam folder.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold mb-2 text-gray-800">
                        Reset your password
                      </h1>
                      <p className="text-gray-500">
                        Enter your email to get started.
                      </p>
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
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
                          className={getInputClassName(error)}
                          required
                        />
                        {error && (
                          <p className="text-red-600 text-xs mt-1.5">{error}</p>
                        )}
                      </div>

                      <div>
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                        >
                          {isLoading
                            ? "Sending Code..."
                            : "Send Verification Code"}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default ForgotPasswordEmailComponent;
