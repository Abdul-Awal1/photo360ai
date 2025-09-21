"use client";
import React, { useState } from "react";
import { ShieldCheck, Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const SuperAdminSignIn: React.FC = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 Password toggle state

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/super-admin/login-super-admin`;

    try {
      const response = await axios.post(
        url,
        { email: email, password: password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      const { status, data } = response;
      // console.log("reload", response.data);

      if (response.status === 200) {
        localStorage.setItem("user_email", response?.data?.data?.email);
        localStorage.setItem("user_name", response?.data?.data?.name);
        router.push("/superadmin");
      }
    } catch (error: any) {
      if (error.response) {
        const { status, data } = error.response;

        if (status === 400) {
          toast.error(data.message || "Invalid input provided.");
        } else if (status === 401) {
          toast.error(data.message || "Invalid credentials.");
        } else if (status === 403) {
          toast.error(data.message || "Account is deactivated.");
        } else if (status === 404) {
          toast.error(data.message || "User not found.");
        } else {
          toast.error(data.message || "Something went wrong.");
        }
      } else if (error.request) {
        toast.error("No response from server. Please try again later.");
      } else {
        toast.error("Error: " + error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col font-sans">
      {/* Navigation Bar */}
      {/* <nav className="bg-white shadow-sm py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-300"
          >
            Reply Master AI
          </Link>
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </nav> */}
      <nav className="gradient-bg-hero shadow-md py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link href="/" className="inline-block">
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="h-8 w-auto"
            />
          </Link>

          <Link href="/" className="text-sm text-white hover:underline">
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-5xl">
          <div className="bg-white shadow-2xl rounded-xl sm:grid sm:grid-cols-2 overflow-hidden">
            {/* Left Panel */}
            <div className="flex flex-col items-center justify-center p-12 gradient-bg-hero text-white">
              <ShieldCheck
                size={100}
                className="mb-6 opacity-75"
                strokeWidth={1}
              />
              <h2 className="text-4xl font-bold mb-3 text-center">
                Super Admin
              </h2>
              <p className="text-lg text-center opacity-90">
                Secure access for authorized personnel only.
              </p>
            </div>

            {/* Right Panel */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2 text-gray-800">
                  Welcome Back
                </h2>
                <p className="text-gray-600">
                  Enter your credentials to proceed.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                {/* Email Input */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-600 mb-2"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 border-2 border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300 placeholder:text-gray-400"
                      placeholder="admin@example.com"
                    />
                  </div>
                </div>

                {/* Password Input with Eye Icon */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-gray-600"
                    >
                      Password
                    </label>
                    {/* <a
                      href="#"
                      className="text-sm text-blue-600 hover:text-blue-500 transition"
                    >
                      Forgot password?
                    </a> */}
                  </div>
                  <div className="relative">
                    <Lock
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3 bg-gray-100 border-2 border-gray-200 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300 placeholder:text-gray-400"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="text-red-500 text-sm text-center bg-red-100 border border-red-200 p-3 rounded-lg">
                    {error}
                  </div>
                )}

                {/* Sign In Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center py-3 px-4 rounded-lg shadow-lg transition-all duration-300 ease-in-out font-bold
                               bg-[#1877F2] text-white hover:bg-[#166FE5] focus:ring-[#1877F2]
                               hover:from-blue-700 hover:to-cyan-600 hover:shadow-blue-500/40 hover:shadow-lg
                               focus:outline-none focus:ring-4 focus:ring-blue-500/50
                               disabled:bg-gray-400 disabled:shadow-none disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Authenticating...
                      </>
                    ) : (
                      <>
                        <LogIn size={20} className="mr-2" />
                        Sign In
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default SuperAdminSignIn;
