"use client";
import React, { useState, useRef, useEffect } from "react";
import { EyeOff, Eye } from "lucide-react";
import Link from "next/link";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

const MainSignInComponentNew: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // --- Validation Pattern ---
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  const navigateToDashBoard = () => {
    // console.log("Response data111111111111111:");
    router.push("/choose-platform");
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = { email: "", password: "" };

    if (!email.trim()) {
      newErrors.email = "Email is required.";
      setErrors(newErrors);
      emailRef.current?.focus();
      return;
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address.";
      setErrors(newErrors);
      emailRef.current?.focus();
      return;
    }

    if (!password) {
      newErrors.password = "Password is required.";
      setErrors(newErrors);
      passwordRef.current?.focus();
      return;
    }

    setIsLoading(true);
    // console.log("Form Submitted:", { email, password });

    const signInData = { email, password };

    fetch(`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/login-user`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signInData),
    })
      .then(async (response) => {
        // console.log("Response object:", response);
        const data = await response.json();
        // console.log("Response data:", data);
        if (data.status === 200) {
          // localStorage.setItem("verificationEmail", email);
          localStorage.setItem("email", data?.email);
          // localStorage.setItem("isDev", data?.isDev);
          if (data?.name) {
            localStorage.setItem("name", data?.name);
          }

          navigateToDashBoard();
          // console.log("Response data:222222222222222222", data);
          toast.success(data.message || "LogIn successfully!");
        } else if (data.status === 400) {
          toast.error(data.message || "Invalid input provided.");
        } else if (data.status === 202) {
          toast.info(data.message || "User exists but not verified.");
        } else if (data.status === 404) {
          toast.error(data.message || "User not available with this email");
        } else if (data.status === 401) {
          toast.error(data.message || "User is not active!");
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
    `w-full px-4 py-2.5 border rounded-lg bg-gray-800 text-white placeholder-gray-400 border-gray-600 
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
  const handleChangeForgotPassword = () => {
    window.location.href = "/auth/forgotPassword/emailVerification";
  };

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

          <nav className=" shadow-sm py-4">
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
              {/* <Link
            href="/auth/signup"
            className="text-xs sm:text-sm text-white hover:underline"
          >
            <span className="max-[425px]:hidden">Don't have an account?</span>{" "}
            Sign Up
          </Link> */}
            </div>
          </nav>

          {/* --- Main Content --- */}
          <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-6xl mx-auto">
              <div className=" rounded-2xl overflow-hidden">
                {/* --- Decorative Side Panel --- */}
                {/* <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-12  text-white text-center"></div> */}

                {/* --- Sign-In Form Section --- */}
                <div className=" md:col-span-7 p-8 sm:p-12 flex flex-col justify-center items-center">
                  {/* <h1 className="text-4xl font-bold mb-3">Welcome Back!</h1>
                  <p className="text-lg opacity-90 leading-relaxed">
                    Sign in to access your dashboard and continue managing your
                    automations.
                  </p> */}
                  <img
                    src="/Icon_W.svg"
                    alt="Reply Master Icon"
                    className="w-32 h-32 mb-10 opacity-90 "
                  />
                  <div className="max-w-md mx-auto w-full">
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold mb-2 text-white">
                        Log in to your account
                      </h1>
                      <p className="text-white">Let's get you back to work!</p>
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-white mb-1.5"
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
                            className="block text-sm font-medium text-white mb-1.5"
                          >
                            Password
                          </label>
                          <button
                            onClick={handleChangeForgotPassword}
                            className="text-xs text-indigo-300 cursor-pointer hover:text-indigo-400 hover:underline transition-colors duration-200"
                          >
                            Forgot password?
                          </button>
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
                            onClick={() =>
                              setIsPasswordHidden(!isPasswordHidden)
                            }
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
                          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-400 hover:bg-indigo-500  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 mb-[22px]"
                        >
                          {isLoading ? "Loging In..." : "Log In"}
                        </button>
                      </div>
                    </form>
                    <Link
                      href="/auth/signup"
                      className="text-xs sm:text-sm text-white hover:underline "
                    >
                      <span className="">Don't have an account?</span>{" "}
                      <span className="text-indigo-300 hover:underline ">
                        Create Now{" "}
                      </span>
                    </Link>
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

export default MainSignInComponentNew;
