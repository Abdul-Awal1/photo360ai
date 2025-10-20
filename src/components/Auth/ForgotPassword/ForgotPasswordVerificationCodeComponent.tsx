"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

const ForgotPasswordVerificationCodeComponent: React.FC = () => {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [email, setEmail] = useState("");

  useEffect(() => {
    const temp_email = localStorage.getItem("forgetPasswordEmail");
    if (temp_email) {
      setEmail(temp_email);
    }
  }, []);

  const [error, setError] = useState("");
  const codeRef = useRef<HTMLInputElement>(null);

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers and limit length to 6
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
    setCode(value);
    if (error) {
      setError("");
    }
  };

  const navigateToResetPasswordPage = () => {
    // console.log("Response data111111111111111:");
    router.push("/auth/forgotPassword/resetPassword");
  };

  // --- Form Submission Handler ---
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (code.length < 6) {
      setError("Please enter the complete 6-digit code.");
      codeRef.current?.focus();
      return;
    }

    setIsLoading(true);
    // console.log("Verifying password reset code:", code);

    // Simulate API call to verify the code
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/verify-forgot-password-code`,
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

      if (data.status === 200 || data.status === 201) {
        localStorage.setItem("VerifyForgotPasswordCode", code);
        toast.success(
          data.message ||
            "Verification code matched! Ready to reset password..."
        );
        navigateToResetPasswordPage();
      } else if (data.status === 400) {
        toast.error(data.message || "Invalid input provided.");
      } else if (data.status === 404) {
        toast.error(data.message || "User not available with this email");
      } else if (data.status === 504) {
        toast.error(data.message || "Invalid verification code!");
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

  const handleResendCode = () => {
    // console.log("Resending verification code for password reset...");
    if (email) {
      resendVerificationEmail(email);
    }
  };

  const resendVerificationEmail = async (email: string) => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/forgot-password`,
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

  // --- Helper function for dynamic input styling ---
  const getInputClassName = (error: string) =>
    `w-full px-4 py-2.5 border rounded-lg bg-gray-800 text-white placeholder-gray-400 
   text-center text-2xl tracking-[1em] border-gray-600 
   focus:outline-none focus:ring-2 transition-all duration-300 ${
     error
       ? "border-red-500 focus:ring-red-500/50"
       : "focus:border-indigo-500 focus:ring-indigo-500/50"
   }`;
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
  return (
    <>
      <div className="gradient-bg text-white">
        <canvas
          ref={canvasRef}
          id="particles"
          className="fixed inset-0 -z-10 pointer-events-none"
        ></canvas>
        <div className="min-h-screen flex flex-col">
          {/* --- Navigation Bar --- */}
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

          {/* --- Main Content --- */}
          <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-6xl mx-auto">
              <div className="rounded-2xl overflow-hidden">
                {/* --- Decorative Side Panel --- */}
                {/* <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-12  text-white text-center">
                  <h1 className="text-4xl font-bold mb-3">
                    Reset Your Password
                  </h1>
                  <p className="text-lg opacity-90 leading-relaxed">
                    Enter the verification code sent to your email to regain
                    access to your account.
                  </p>
                </div> */}

                {/* --- Form Section --- */}
                <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center items-center">
                  <img
                    src="/Icon_W.svg"
                    alt="Reply Master Icon"
                    className="w-32 h-32 mb-6 opacity-90"
                  />
                  <div className="max-w-md mx-auto w-full">
                    <div className="text-center mb-8">
                      <h1 className="text-4xl font-bold mb-3">
                        Reset Your Password
                      </h1>
                      <h1 className="text-2xl font-bold mb-2 text-white">
                        Check Your Email
                      </h1>
                      <p className="text-white">
                        We've sent a 6-digit code to help you reset your
                        password.
                      </p>
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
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
                          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-400 hover:bg-indigo-500  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 mb-[22px]"
                        >
                          {isLoading ? "Verifying..." : "Verify Code"}
                        </button>
                      </div>

                      <div className="text-center text-sm">
                        <p className="text-white">
                          Didn't receive the code?{" "}
                          <button
                            type="button"
                            onClick={handleResendCode}
                            className="font-medium text-indigo-300 hover:underline"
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
      </div>
    </>
  );
};

export default ForgotPasswordVerificationCodeComponent;
