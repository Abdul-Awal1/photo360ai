"use client";
import React, { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import constants from "@/utils/constants";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  MessageCircle as WhatsAppIcon,
  Send as TelegramIcon,
  EyeOff,
  Eye,
} from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PasswordChecklist = dynamic(() => import("react-password-checklist"), {
  ssr: false,
});
const MainSignUpCompopnent: React.FC = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isPasswordHide, setIsPasswordHide] = useState(true);
  const [password, setPassword] = useState("");
  const [isTermsAndCondition, setIsTermsAndCondition] = useState(false);
  const [errorFirstName, setErrorFirstName] = useState("");
  const [errorLastName, setErrorLastName] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [errorCondition, setErrorCondition] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const nameAlphabetWithSpaceAndPeriodPattern =
    constants.namePatternCheckChatBot;
  const emailPattern = constants.emailPatternCheckChatBot;
  const passwordPattern = constants.passwordPatternCheckChatBot;

  const handleChangeFirstName = (e) => {
    const value = e.target.value;
    setFirstName(value);
    if (!value.trim()) {
      setErrorFirstName("First name is required.");
    } else if (!nameAlphabetWithSpaceAndPeriodPattern.test(value)) {
      setErrorFirstName("Only letters and spaces are allowed.");
    } else {
      setErrorFirstName("");
    }
  };

  const handleChangeLastName = (e) => {
    const value = e.target.value;
    setLastName(value);
    if (!value.trim()) {
      setErrorLastName("Last name is required.");
    } else if (!nameAlphabetWithSpaceAndPeriodPattern.test(value)) {
      setErrorLastName("Only letters and spaces are allowed.");
    } else {
      setErrorLastName("");
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (!value.trim()) {
      setErrorEmail("Email is required.");
    } else if (!emailPattern.test(value)) {
      setErrorEmail("Please enter a valid email address.");
    } else {
      setErrorEmail("");
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (!value) {
      setErrorPassword("Password is required.");
    } else if (!passwordPattern.test(value)) {
      setErrorPassword("Password must meet all the requirements.");
    } else {
      setErrorPassword("");
    }
  };
  // const handlePasswordChange = (e) => {
  //   const value = e.target.value;
  //   setPassword(value);

  //   if (!value) {
  //     setErrorPassword("Password is required.");
  //   } else if (value.length < 6) {
  //     setErrorPassword("Password must be at least 6 characters.");
  //   } else {
  //     setErrorPassword("");
  //   }
  // };
  const navigateToVerification = () => {
    // console.log("Response data111111111111111:");
    router.push("/auth/signup/verification");
  };

  const navigateToDashBoard = () => {
    // console.log("Response data111111111111111:");
    router.push("/choose-platform");
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // Reset previous errors
    // setErrorFirstName("");
    // setErrorLastName("");
    setErrorEmail("");
    setErrorPassword("");
    setErrorCondition("");

    let isValid = true;

    // if (!firstName.trim()) {
    //   setErrorFirstName("First name is required.");
    //   document.getElementById("firstName")?.focus();
    //   isValid = false;
    //   return;
    // }
    // if (!lastName.trim()) {
    //   setErrorLastName("Last name is required.");
    //   document.getElementById("lastName")?.focus();
    //   isValid = false;
    //   return;
    // }
    if (!email.trim()) {
      setErrorEmail("Email is required.");
      document.getElementById("email")?.focus();
      isValid = false;
      return;
    } else if (!emailPattern.test(email)) {
      setErrorEmail("Please enter a valid email address.");
      document.getElementById("email")?.focus();
      isValid = false;
      return;
    }
    if (!password) {
      setErrorPassword("Password is required.");
      document.getElementById("password")?.focus();
      isValid = false;
      return;
    } else if (!passwordPattern.test(password)) {
      setErrorPassword("Password must meet all the requirements.");
      document.getElementById("password")?.focus();
      isValid = false;
      return;
    }
    if (!isTermsAndCondition) {
      setErrorCondition("You must agree to the terms.");
      isValid = false;
      return;
    }

    setIsLoading(true);

    const signUpData = { email, password };

    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/register-user`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signUpData),
      }
    )
      .then(async (response) => {
        // console.log("Response object:", response);
        const data = await response.json();
        // console.log("Response data:", data);
        if (data.status === 200) {
          localStorage.setItem("verificationEmail", email);
          // localStorage.setItem("isdev", data.isDev);
          navigateToDashBoard();
          // console.log("Response data:222222222222222222", data);
          toast.success(data.message || "User registered successfully!");
        } else if (data.status === 400) {
          toast.error(data.message || "Invalid input provided.");
        } else if (data.status === 202) {
          toast.info(
            data.message ||
              "User exists but not verified. Please check your email."
          );
        } else if (data.status === 203) {
          toast.error(
            data.message || "User already exists and verified with this email."
          );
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
  return (
    <>
      <div className="gradient-bg text-white">
        <canvas
          ref={canvasRef}
          id="particles"
          className="fixed inset-0 -z-10 pointer-events-none"
        ></canvas>
        <div className="min-h-screen  flex flex-col">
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
              {/* <Link
            href="/auth/signin"
            className="text-xs sm:text-sm text-white hover:underline"
          >
            <span className="max-[425px]:hidden">Already have an account?</span>{" "}
            Sign In
          </Link> */}
            </div>
          </nav>

          <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-6xl mx-auto">
              <div className=" rounded-xl overflow-hidden">
                {/* <div className="hidden items-center justify-center p-12 text-white">
                  <h1 className="text-4xl font-bold mb-3 text-center">
                    Supercharge your social media presence.
                  </h1>
                  <p className="text-lg text-center opacity-90">
                    Automate replies, boost engagement, and grow your sales.
                    Start free in 30 seconds.
                  </p>
                </div> */}

                <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center items-center">
                  <img
                    src="/Icon_W.svg"
                    alt="Reply Master Icon"
                    className="w-32 h-32 opacity-90"
                  />
                  <div className="max-w-md mx-auto w-full">
                    {/* <div className="md:hidden text-center mb-8">
                <img
                  src="/Logo.svg"
                  alt="Reply Master AI Logo"
                  className="w-58 h-8"
                />
                <h1 className="text-3xl font-bold mb-2 text-gray-800">
                  Supercharge your social media presence.
                </h1>
                <p className="text-gray-600 text-sm">
                  {" "}
                  Automate replies, boost engagement, and grow your sales. Start
                  free in 30 seconds.
                </p>
              </div> */}

                    {/* --- SIGN UP FORM STARTS HERE --- */}
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      noValidate
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={handleChangeFirstName}
                      placeholder="John"
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errorFirstName
                          ? "border-black focus:ring-black"
                          : "border-gray-300 focus:ring-indigo-500"
                      }`}
                      required
                    />
                    {errorFirstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errorFirstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={handleChangeLastName}
                      placeholder="Doe"
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errorLastName
                          ? "border-black focus:ring-black"
                          : "border-gray-300 focus:ring-indigo-500"
                      }`}
                      required
                    />
                    {errorLastName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errorLastName}
                      </p>
                    )}
                  </div> */}
                      </div>
                      <div className="text-center mb-0">
                        <h1 className="text-3xl font-bold mb-5 text-white flex justify-center">
                          Create an Account
                        </h1>

                        <p className="text-white -mb-4">
                          Join us and unlock the benefits.
                        </p>
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-white mb-1"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={handleEmailChange}
                          placeholder="you@example.com"
                          className={getInputClassName(errorEmail)}
                          required
                        />
                        {errorEmail && (
                          <p className="text-red-500 text-xs mt-1">
                            {errorEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="password"
                          className="block text-sm font-medium text-white mb-1"
                        >
                          Password
                        </label>
                        <div className="relative">
                          <input
                            id="password"
                            type={isPasswordHide ? "password" : "text"}
                            value={password}
                            onChange={handlePasswordChange}
                            placeholder="Create password"
                            className={getInputClassName(errorPassword)}
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setIsPasswordHide(!isPasswordHide)}
                            className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600"
                          >
                            {isPasswordHide ? (
                              <EyeOff size={20} />
                            ) : (
                              <Eye size={20} />
                            )}
                          </button>
                        </div>
                        {errorPassword && (
                          <p className="text-red-500 text-xs mt-1">
                            {errorPassword}
                          </p>
                        )}
                      </div>

                      {password.length > 0 && (
                        <div className="text-xs text-white">
                          <PasswordChecklist
                            rules={[
                              "minLength",
                              "specialChar",
                              "number",
                              "capital",
                              "lowercase",
                            ]}
                            minLength={6}
                            value={password}
                            messages={{
                              minLength: "At least 6 characters.",
                              specialChar: "A special character.",
                              number: "A number.",
                              capital: "An uppercase letter.",
                              lowercase: "A lowercase letter.",
                            }}
                          />
                        </div>
                      )}
                      {/* <div>
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        type={isPasswordHide ? "password" : "text"}
                        value={password}
                        onChange={handlePasswordChange}
                        placeholder="Create password"
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                          errorPassword
                            ? "border-black focus:ring-black"
                            : "border-gray-300 focus:ring-indigo-500"
                        }`}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setIsPasswordHide(!isPasswordHide)}
                        className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600"
                      >
                        {isPasswordHide ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                    {errorPassword && (
                      <p className="text-red-500 text-xs mt-1">
                        {errorPassword}
                      </p>
                    )}
                  </div>

                  {password.length > 0 && (
                    <div className="text-xs text-gray-600 mt-1">
                      <p>
                        {password.length >= 6
                          ? "Password length is good."
                          : " At least 6 characters required."}
                      </p>
                    </div>
                  )} */}
                      <div>
                        <div className="flex items-start ">
                          <div className="flex items-center h-5">
                            <input
                              id="terms"
                              name="terms"
                              type="checkbox"
                              checked={isTermsAndCondition}
                              onChange={(e) => {
                                setIsTermsAndCondition(e.target.checked);
                                setErrorCondition("");
                              }}
                              className={`focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded ${
                                errorCondition ? "border-red-500" : ""
                              }`}
                            />
                          </div>

                          <div className="ml-3 text-sm">
                            <label
                              htmlFor="terms"
                              className="font-medium text-white"
                            >
                              I agree to the{" "}
                              <a
                                href="/terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-indigo-300 font-bold hover:underline hover:text-indigo-400 transition-colors duration-200"
                              >
                                Terms
                              </a>{" "}
                              and{" "}
                              <a
                                href="/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-indigo-300 font-bold hover:underline hover:text-indigo-400 transition-colors duration-200"
                              >
                                Privacy Policy
                              </a>
                            </label>
                          </div>
                        </div>
                        {errorCondition && (
                          <p className="text-red-500 text-xs mt-1">
                            {errorCondition}
                          </p>
                        )}
                      </div>

                      <div>
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-400 hover:bg-indigo-500  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed mb-2"
                        >
                          {isLoading ? "Creating Account..." : "Create Account"}
                        </button>
                      </div>
                    </form>
                    <Link
                      href="/auth/signin"
                      className="text-xs sm:text-sm text-white hover:underline mt-3"
                    >
                      <span className="">Already have an account?</span>{" "}
                      <span className="text-indigo-300 hover:underline">
                        Log In
                      </span>
                    </Link>
                    {/* --- SIGN UP FORM ENDS HERE --- */}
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

export default MainSignUpCompopnent;
