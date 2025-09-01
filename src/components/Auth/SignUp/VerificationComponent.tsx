"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

const VerificationComponent: React.FC = () => {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const temp_email = localStorage.getItem("verificationEmail");
    if (temp_email) {
      setEmail(temp_email);
    }
  }, []);
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers and limit length to 6
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
    setCode(value);
    if (error) {
      setError("");
    }
  };

  // --- Resend Code Handler ---
  const handleResendCode = () => {
    // console.log("Resending verification code...");
    if (email) {
      resendVerificationEmail(email);
    }
  };

  // --- Helper function for dynamic input styling ---
  const getInputClassName = (error: string) =>
    `w-full px-4 py-2.5 border rounded-lg bg-gray-50 text-center text-2xl tracking-[1em] focus:outline-none focus:ring-2 transition-all duration-300 ${
      error
        ? "border-red-500 focus:ring-red-500/50"
        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/50"
    }`;

  const resendVerificationEmail = async (email: string) => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/send-verification-code`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();
      // console.log("sendVerificationEmail response:", data);

      if (data.status === 200 || data.status === 201) {
        toast.success(data.message || "Verification email sent successfully!");
        // navigateToVerification();
      } else if (data.status === 400) {
        toast.error(data.message || "Invalid input provided.");
      } else if (data.status === 203) {
        toast.error(
          data.message || "User already exists and verified with this email."
        );
      } else if (data.status === 404) {
        toast.error(data.message || "No user found with this email!");
      } else {
        toast.error(
          data.message ||
            "Something went wrong while sending verification email."
        );
      }
    } catch (error: any) {
      // console.log("sendVerificationEmail error:", error);
      toast.error(error.message || "Request failed!");
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToSignInPage = () => {
    // console.log("Response data111111111111111:");
    localStorage.clear();
    router.push("/auth/signin");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // console.log("Resending verification code...");
    if (code.length < 6) {
      setError("Please enter the complete 6-digit code.");
      codeRef.current?.focus();
      return;
    }
    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/verify-code`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, code }),
        }
      );

      const data = await response.json();
      // console.log("sendVerificationEmail response:", data);

      if (data.status === 200) {
        toast.success(
          data.message || "Registration successful! Please login now."
        );
        navigateToSignInPage();
        // navigateToVerification();
      } else if (data.status === 400) {
        toast.error(data.message || "Invalid input provided.");
      } else if (data.status === 404) {
        toast.error(data.message || "No user found with this email!");
      } else {
        toast.error(
          data.message ||
            "The verification code entered is invalid. Please try again."
        );
      }
    } catch (error: any) {
      // console.log("sendVerificationEmail error:", error);
      toast.error(error.message || "Request failed!");
    } finally {
      setIsLoading(false);
    }
  };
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
                    A 6-digit code was sent this <strong>{email} </strong> email
                    address.
                  </p>
                  <p className="text-indigo-600">
                    If you don’t see it in your inbox, please check your spam or
                    junk folder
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
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default VerificationComponent;
