"use client";
import React, { useState, useEffect, useRef } from "react";
import { HiEye, HiEyeOff } from "react-icons/hi"; // 👈 Password toggle icons
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa"; // 👈 Validation rule icons
import Link from "next/link";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

const RuleItem = ({ text, isValid }: { text: string; isValid: boolean }) => (
  <div
    className={`flex items-center text-sm transition-colors duration-300 ${
      isValid ? "text-green-600" : "text-gray-500"
    }`}
  >
    {isValid ? (
      <FaCheckCircle className="mr-2 h-4 w-4 text-green-500" />
    ) : (
      <FaTimesCircle className="mr-2 h-4 w-4 text-red-500" />
    )}
    {text}
  </div>
);

const ForgotPasswordEmailComponentRM: React.FC = () => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [validation, setValidation] = useState({
    minLength: false,
    // specialChar: false,
    // number: false,
    // capital: false,
    // lowercase: false,
    match: false,
  });

  useEffect(() => {
    const temp_email = localStorage.getItem("forgetPasswordEmail");
    const temp_code = localStorage.getItem("VerifyForgotPasswordCode");
    if (temp_email) {
      setEmail(temp_email);
    }
    if (temp_code) {
      setCode(temp_code);
    }
  }, []);

  // --- Validation Rules ---
  const rules = {
    minLength: {
      text: "At least 6 characters",
      test: (v: string) => v.length >= 6,
    },
    // specialChar: {
    //   text: "A special character (!@#$...)",
    //   test: (v: string) => /[!@#$%^&*(),.?":{}|<>]/.test(v),
    // },
    // number: { text: "A number (0-9)", test: (v: string) => /\d/.test(v) },
    // capital: {
    //   text: "An uppercase letter (A-Z)",
    //   test: (v: string) => /[A-Z]/.test(v),
    // },
    // lowercase: {
    //   text: "A lowercase letter (a-z)",
    //   test: (v: string) => /[a-z]/.test(v),
    // },
    match: {
      text: "Passwords match",
      test: (v: string, v2: string) => v === v2 && v !== "",
    },
  };

  const navigateToSignInPage = () => {
    // console.log("Response data111111111111111:");
    localStorage.clear();
    router.push("/auth/signin");
  };

  // --- Effect to run validation on password changes ---
  useEffect(() => {
    const newValidation = {
      minLength: rules.minLength.test(password),
      // specialChar: rules.specialChar.test(password),
      // number: rules.number.test(password),
      // capital: rules.capital.test(password),
      // lowercase: rules.lowercase.test(password),
      match: rules.match.test(password, confirmPassword),
    };
    setValidation(newValidation);

    const allValid = Object.values(newValidation).every(Boolean);
    setIsPasswordValid(allValid);
  }, [password, confirmPassword]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!isPasswordValid) {
      setError("Please ensure your password meets all requirements.");
      return;
    }

    setIsLoading(true);
    // console.log("Resetting password...");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/reset-password`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, code, new_password: password }),
        }
      );

      const data = await response.json();
      // console.log("sendVerificationEmail response:", data);

      if (data.status === 200) {
        toast.success(data.message || "Password changed successfully!");
        navigateToSignInPage();
        // navigateToVerification();
      } else if (data.status === 400) {
        toast.error(data.message || "Invalid input provided.");
      } else if (data.status === 404) {
        toast.error(data.message || "No user found with this email!");
      } else if (data.status === 505) {
        toast.error(
          data.message || "Password length must be 8 characters long!"
        );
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
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const numParticles = 100;

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = "rgba(255, 255, 255, 0.5)";
      }
      update() {
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        this.x += this.speedX;
        this.y += this.speedY;
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      particles = [];
      for (let i = 0; i < numParticles; i++) {
        particles.push(
          new Particle(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          )
        );
      }
    }

    let animationFrameId;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    }

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    init();
    animate();

    window.addEventListener("resize", handleResize);

    // Cleanup function
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  const handleChangeForgotPassword = () => {
    window.location.href = "/auth/forgotPassword/emailVerification";
  };
  const getInputClassName = (error: string) =>
    `w-full px-4 py-2.5 border rounded-lg bg-gray-800 text-white placeholder-gray-400 border-gray-600 
  focus:outline-none focus:ring-2 transition-all duration-300 ${
    error
      ? "border-red-500 focus:ring-red-500/50"
      : "focus:border-indigo-500 focus:ring-indigo-500/50"
  }`;
  return (
    <>
      <div className="gradient-bg text-white">
        <canvas
          ref={canvasRef}
          id="particles"
          className="fixed inset-0 -z-10 pointer-events-none"
        ></canvas>
        <div className="min-h-screen flex flex-col">
          {/* --- Nav --- */}
          <nav className="shadow-sm py-4">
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

          {/* --- Main --- */}
          <main className="flex-grow flex justify-center items-center min-h-screen px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-6xl mx-auto">
              <div className="rounded-2xl overflow-hidden">
                {/* Side Panel */}
                {/* <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-12 text-white text-center">
                  <h1 className="text-4xl font-bold mb-3">
                    Create a New Password
                  </h1>
                  <p className="text-lg opacity-90 leading-relaxed">
                    Your new password must be secure and different from previous
                    passwords.
                  </p>
                </div> */}

                {/* Form */}
                <div className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
                  <div className="w-full max-w-6xl mx-auto">
                    <div className=" rounded-2xl overflow-hidden">
                      <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center items-center">
                        {isSuccess ? (
                          <div className="text-center p-8 bg-green-50 rounded-lg border border-green-200">
                            <h2 className="text-2xl font-bold text-green-800 mb-2">
                              Success!
                            </h2>
                            <p className="text-green-700">
                              Your password has been changed successfully.
                            </p>
                          </div>
                        ) : (
                          <>
                            <img
                              src="/Icon_W.svg"
                              alt="Reply Master Icon"
                              className="w-32 h-32 mb-6 opacity-90"
                            />
                            <div className="text-center mb-8">
                              <h1 className="text-3xl font-bold mb-2 text-white">
                                Set New Password
                              </h1>
                              <p className="text-white">
                                Please create a new, secure password for your
                                account.
                              </p>
                            </div>

                            <form
                              onSubmit={handleSubmit}
                              className="space-y-5 w-full max-w-md mx-auto"
                              noValidate
                            >
                              {/* Password */}
                              <div>
                                <label
                                  htmlFor="password"
                                  className="text-sm font-medium text-white"
                                >
                                  New Password
                                </label>
                                <div className="relative mt-1">
                                  <input
                                    id="password"
                                    type={
                                      isPasswordVisible ? "text" : "password"
                                    }
                                    value={password}
                                    onChange={(e) =>
                                      setPassword(e.target.value)
                                    }
                                    className={getInputClassName(error)}
                                    required
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setIsPasswordVisible(!isPasswordVisible)
                                    }
                                    className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600 transition-colors"
                                  >
                                    {isPasswordVisible ? (
                                      <HiEyeOff />
                                    ) : (
                                      <HiEye />
                                    )}
                                  </button>
                                </div>
                                {password.length > 0 && (
                                  <div
                                    className={`text-sm font-semibold mt-1 ${
                                      password.length >= 6
                                        ? "text-green-500"
                                        : "text-red-500"
                                    }`}
                                  >
                                    <p>
                                      {password.length >= 6
                                        ? "Password length is good."
                                        : "At least 6 characters required."}
                                    </p>
                                  </div>
                                )}

                                {/* {password.length > 0 && (
                          <div className="mt-3 space-y-1.5 pl-1">
                            <RuleItem
                              text={rules.minLength.text}
                              isValid={validation.minLength}
                            />
                            <RuleItem
                              text={rules.specialChar.text}
                              isValid={validation.specialChar}
                            />
                            <RuleItem
                              text={rules.number.text}
                              isValid={validation.number}
                            />
                            <RuleItem
                              text={rules.capital.text}
                              isValid={validation.capital}
                            />
                            <RuleItem
                              text={rules.lowercase.text}
                              isValid={validation.lowercase}
                            />
                          </div>
                        )} */}
                              </div>

                              {/* Confirm Password */}
                              <div>
                                <label
                                  htmlFor="confirm-password"
                                  className="text-sm font-medium text-white"
                                >
                                  Confirm New Password
                                </label>
                                <div className="relative mt-1">
                                  <input
                                    id="confirm-password"
                                    type={
                                      isConfirmPasswordVisible
                                        ? "text"
                                        : "password"
                                    }
                                    value={confirmPassword}
                                    onChange={(e) =>
                                      setConfirmPassword(e.target.value)
                                    }
                                    className={getInputClassName(error)}
                                    required
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setIsConfirmPasswordVisible(
                                        !isConfirmPasswordVisible
                                      )
                                    }
                                    className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600 transition-colors"
                                  >
                                    {isConfirmPasswordVisible ? (
                                      <HiEyeOff />
                                    ) : (
                                      <HiEye />
                                    )}
                                  </button>
                                </div>

                                {confirmPassword.length > 0 && (
                                  <div className="mt-2 pl-1">
                                    <RuleItem
                                      text={rules.match.text}
                                      isValid={validation.match}
                                    />
                                  </div>
                                )}
                              </div>

                              {error && (
                                <p className="text-red-600 text-sm mt-1.5 text-center">
                                  {error}
                                </p>
                              )}

                              <div>
                                <button
                                  type="submit"
                                  disabled={isLoading || !isPasswordValid}
                                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                                >
                                  {isLoading ? "Saving..." : "Reset Password"}
                                </button>
                              </div>
                            </form>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          <ToastContainer position="top-right" autoClose={3000} />
        </div>
      </div>
    </>
  );
};

export default ForgotPasswordEmailComponentRM;
