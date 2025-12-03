"use client";

import React, { useState, useEffect, useRef, FC } from "react";

import {
  FaChevronDown,
  FaChevronUp,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

// import {video} from "../../../public/"

interface HomePageProps {
  setCurrentPage: (page: string) => void;
}

const HomePage: FC<HomePageProps> = ({ setCurrentPage }) => {
  // Component for the CSS styles to keep the JSX cleaner

  // SVG Animation Component

  const WorkflowAnimation = () => (
    <div
      className="relative w-full max-w-lg mx-auto h-96 lg:h-full flex items-center justify-center fade-in-pop"
      style={{ animationDelay: "2s" }}
    >
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <g transform="translate(170 170)">
          <circle cx="30" cy="30" r="35" fill="rgba(255, 255, 255, 0.1)" />

          <image
            href="/favicon.svg"
            x="0"
            y="0"
            width="60"
            height="60"
            preserveAspectRatio="xMidYMid meet"
          />

          <text
            x="30"
            y="85"
            fill="white"
            fontSize="10"
            textAnchor="middle"
            fontWeight="bold"
          >
            ReplyMaster.ai
          </text>
        </g>

        {/* --- Connection Lines --- */}

        <path
          d="M 60,60 Q 120,120 180,180"
          stroke="#4f46e5"
          strokeWidth="1.5"
          fill="none"
        />

        <path
          d="M 340,60 Q 280,120 220,180"
          stroke="#4f46e5"
          strokeWidth="1.5"
          fill="none"
        />

        <path
          d="M 200,350 Q 200,280 200,220"
          stroke="#4f46e5"
          strokeWidth="1.5"
          fill="none"
        />

        {/* --- Facebook --- */}

        <g transform="translate(40, 40)">
          {/* Icon Circle */}

          <circle cx="20" cy="20" r="20" fill="#1877F2" />

          <foreignObject x="0" y="0" width="40" height="40">
            <div className="flex justify-center items-center w-full h-full">
              <FaFacebookF className="text-white text-sm" />
            </div>
          </foreignObject>

          {/* Original Comment & Reply Popups */}

          <g className="comment-pop">
            <rect
              x="-40"
              y="-10"
              width="35"
              height="18"
              rx="4"
              fill="#374151"
            />

            <text x="-34" y="3" fill="white" fontSize="8">
              Great!
            </text>

            <path d="M-5 -2 L -5 10 L 5 4 z" fill="#374151" />
          </g>

          <g className="reply-pop">
            <rect x="50" y="25" width="45" height="18" rx="4" fill="#6366f1" />

            <text x="56" y="38" fill="white" fontSize="8">
              Thanks! ✨
            </text>

            <path d="M50 35 L 50 25 L 42 30 z" fill="#6366f1" />
          </g>
        </g>

        {/* --- Instagram --- */}

        <g transform="translate(320, 40)">
          <circle cx="20" cy="20" r="20" fill="url(#instagramGradient)" />

          <foreignObject x="0" y="0" width="40" height="40">
            <div className="flex justify-center items-center w-full h-full">
              <FaInstagram className="text-white text-sm" />
            </div>
          </foreignObject>

          <g className="comment-pop" style={{ animationDelay: "1s" }}>
            <rect
              x="-40"
              y="-10"
              width="35"
              height="18"
              rx="4"
              fill="#374151"
            />

            <text x="-32" y="3" fill="white" fontSize="8">
              Price?
            </text>

            <path d="M-5 -2 L -5 10 L 5 4 z" fill="#374151" />
          </g>

          <g className="reply-pop" style={{ animationDelay: "1s" }}>
            <rect x="50" y="25" width="45" height="18" rx="4" fill="#6366f1" />

            <text x="54" y="38" fill="white" fontSize="8">
              DM sent!
            </text>

            <path d="M50 35 L 50 25 L 42 30 z" fill="#6366f1" />
          </g>
        </g>

        {/* --- WhatsApp --- */}

        <g transform="translate(180, 330)">
          <circle cx="20" cy="20" r="20" fill="#25D366" />

          <foreignObject x="0" y="0" width="40" height="40">
            <div className="flex justify-center items-center w-full h-full">
              <FaWhatsapp className="text-white text-sm" />
            </div>
          </foreignObject>

          <g className="comment-pop" style={{ animationDelay: "1s" }}>
            <rect
              x="-50"
              y="-10"
              width="45"
              height="18"
              rx="4"
              fill="#374151"
            />

            <text x="-43" y="3" fill="white" fontSize="8">
              Available?
            </text>

            <path d="M-5 -2 L -5 10 L 5 4 z" fill="#374151" />
          </g>

          <g className="reply-pop" style={{ animationDelay: "0.5s" }}>
            <rect x="50" y="25" width="60" height="18" rx="4" fill="#6366f1" />

            <text x="54" y="38" fill="white" fontSize="8">
              Yes! How can I help?
            </text>

            <path d="M50 35 L 50 25 L 42 30 z" fill="#6366f1" />
          </g>
        </g>

        {/* --- Instagram Gradient Definition --- */}

        <defs>
          <linearGradient id="instagramGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#feda75" />

            <stop offset="50%" stopColor="#d62976" />

            <stop offset="100%" stopColor="#962fbf" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );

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

  const [counter, setCounter] = useState(1199500);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => prev + Math.floor(Math.random() * 5 + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleChangeSignUp = () => {
    window.open("/auth/signup", "_blank");
  };

  const handleChangeTryDemo = () => {
    window.open("/try-demo", "_blank");
  };

  const videoRef = useRef<HTMLVideoElement>(null);

  const [isInView, setIsInView] = useState(false);

  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),

      { threshold: 0.5 }
    );

    const videoEl = videoRef.current;

    if (videoEl) observer.observe(videoEl);

    return () => {
      if (videoEl) observer.unobserve(videoEl);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      if (isInView) {
        video.muted = true;

        video.play().catch((e) => {
          console.warn("Autoplay failed", e);
        });
      } else {
        video.pause();
      }
    }
  }, [isInView]);

  const handleUnmute = () => {
    const video = videoRef.current;

    if (video) {
      video.muted = true;

      setIsMuted(true);
    }
  };

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do I need coding skills?",

      answer:
        "No, not at all! Reply Master AI is a plug & play solution. You can connect your accounts and set up your first automations in just a few minutes, no technical skills required.",
    },

    {
      question: "Is it safe?",

      answer:
        "Yes, security is our top priority. We are 100% secure, using official platform APIs for all integrations, and are fully GDPR-compliant.",
    },

    {
      question: "What platforms are supported?",

      answer:
        "We currently support Facebook, Instagram, and WhatsApp. We're always working on adding more platforms!",
    },

    {
      question: "Can I cancel anytime?",

      answer:
        "Absolutely. You can cancel your subscription at any time. There are no long-term contracts or hidden fees.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const logos = [
    { src: "/Icon/Babylon_Resources_Ltd.png", alt: "Babylon_Resources_Ltd" },
    { src: "/Icon/AuraTale.jpg", alt: "AuraTale" },
    { src: "/Icon/ArchiBuild_Solutions.jpg", alt: "ArchiBuild_Solutions" },
    { src: "/Icon/Footprints.jpg", alt: "Footprints" },
    { src: "/Icon/GPS71.png", alt: "GPS_71" },
    { src: "/Icon/Happycakezone.jpg", alt: "Happycakezone" },
    {
      src: "/Icon/NewgenTechnologyLimited.png",
      alt: "NewgenTechnologyLimited",
    },
    { src: "/Icon/NewHorizonsBangladesh.png", alt: "NewHorizonsBangladesh" },
    { src: "/Icon/Skillshoper.jpg", alt: "Skillshoper" },
    { src: "/Icon/TriangleInternational.jpg", alt: "TriangleInternational" },
    { src: "/Icon/UrbanThreadCollective.jpg", alt: "UrbanThreadCollective" },
    { src: "/Icon/XinoMart.jpg", alt: "XinoMart" },
    { src: "/Icon/MSTeaLeafSupply.png", alt: "MSTeaLeafSupply" },
    { src: "/Icon/mahmud.jpg", alt: "mahmud" },
    { src: "/Icon/Glowgoodly.jpg", alt: "Glowgoodly" },
    { src: "/Icon/megamallify.jpg", alt: "megamallify" },
    {
      src: "/Icon/MistriparaPremierLeague.jpg",
      alt: "MistriparaPremierLeague",
    },
  ];

  return (
    <>
      {/* Hero Section */}

      <div className="gradient-bg text-white">
        <canvas ref={canvasRef} id="particles"></canvas>

        <div className="relative min-h-screen flex items-center justify-center p-4 lg:p-8 z-10">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-10 sm:mt-10 md:mt-20 lg:mt-1">
            <div
              className="text-center lg:text-left fade-in-pop"
              style={{ animationDelay: "0.2s" }}
            >
              {/* --- 11.11 BIG BEEPING STICKER --- */}
              <div className="mb-8 flex justify-center rotate-[-4deg]">
                <div className="relative beep-animation select-none cursor-default">
                  {/* Soft Glow Behind */}
                  <div className="absolute inset-0 rounded-full bg-red-500 opacity-40 blur-2xl"></div>

                  {/* Main Circular Badge */}
                  <div
                    className="rounded-full bg-gradient-to-br from-red-600 to-red-400 text-white font-black text-xl lg:text-3xl 
      px-10 py-4 shadow-2xl ring-4 ring-white/60 drop-shadow-[0_0_25px_rgba(255,0,0,0.7)]
      flex flex-col items-center justify-center rotation-[3deg] "
                  >
                    🎉 MEGA SALE 🎉
                    <span className="text-4xl lg:text-5xl mt-2 tracking-wider">
                      50% OFF
                    </span>
                    <span className="text-sm lg:text-base mt-1 font-semibold">
                      Limited Time Only
                    </span>
                  </div>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight md:mt-20 lg:mt-[70px]">
                Automate Every Message.{" "}
                <span className="text-indigo-400">Master Every Reply.</span>
              </h1>

              <p className="mt-4 md:mt-6 text-lg md:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0">
                Reply Master AI handles Facebook, WhatsApp, and Instagram
                messages and comments for you instantly, intelligently,
                effortlessly.
              </p>

              <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={handleChangeSignUp}
                  className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105"
                >
                  Get Started Free
                </button>

                <a
                  href="#video-demo"
                  onClick={(e) => {
                    e.preventDefault();

                    document

                      .getElementById("video-demo")

                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-block bg-gray-700/50 hover:bg-gray-600/50 backdrop-blur-sm text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 border border-gray-600"
                >
                  Watch Demo
                </a>
              </div>

              <div className="mt-8 text-gray-400">
                <p>✓ Trusted by 200+ Businesses</p>
              </div>
            </div>

            <WorkflowAnimation />
          </div>
        </div>
      </div>

      {/* Live Counter */}

      {/* <div className="bg-gray-800 py-4"> 

<div className="container mx-auto px-6 text-center text-white"> 

<p className="font-bold text-lg"> 

Over{" "} 

<span className="text-indigo-400 text-2xl"> 

{counter.toLocaleString()} 

</span>{" "} 

replies automated already! 

</p> 

</div> 

</div> */}

      {/* How It Works */}

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            Get Started in <span className="gradient-text">3 Simple Steps</span>
          </h2>

          <div className="relative grid md:grid-cols-3 gap-8">
            <div
              className="absolute top-1/2 left-0 w-full h-1 bg-gray-300 hidden md:block"
              style={{ transform: "translateY(-50%)" }}
            ></div>

            <div className="relative bg-gray-50 px-4">
              <div className="bg-violet-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 border-4 border-gray-50">
                1
              </div>

              <h3 className="text-xl font-bold mb-2">Connect</h3>

              <p>
                Connect your Facebook, Instagram, or WhatsApp accounts securely
                in seconds.
              </p>
            </div>

            <div className="relative bg-gray-50 px-4">
              <div className="bg-violet-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 border-4 border-gray-50">
                2
              </div>

              <h3 className="text-xl font-bold mb-2">Customize</h3>

              <p>
                Customize your AI's personality and set up your automated reply
                rules and styles.
              </p>
            </div>

            <div className="relative bg-gray-50 px-4">
              <div className="bg-violet-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 border-4 border-gray-50">
                3
              </div>

              <h3 className="text-xl font-bold mb-2">Automate</h3>

              <p>
                Let Reply Master AI handle your messages and comments
                automatically, 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explainer Video */}

      <section id="video-demo" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            See Reply Master AI in <span className="gradient-text">Action</span>
          </h2>

          <div className="relative max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-gray-200 transition-shadow duration-300">
            <div className="w-full aspect-w-16 aspect-h-9 bg-black relative">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                playsInline
                controls
                muted={isMuted}
                poster="https://placehold.co/640x360/cccccc/ffffff?text=Demo+Video"
              >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {isMuted && (
                <button
                  onClick={handleUnmute}
                  className="absolute bottom-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-md shadow-lg hover:bg-yellow-600 transition"
                ></button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Testimonials */}

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          {/* <div className="max-w-3xl mx-auto"> 

<img 

src="favicon.svg" 

alt="Customer photo" 

className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-lg" 

/> 

<blockquote className="text-2xl font-semibold text-gray-800 italic"> 

“Reply Master AI saved me 10 hours a week and doubled my sales 

inquiries!” 

</blockquote> 

<p className="mt-4 font-bold text-gray-700"> 

– Sarah, Small Business Owner 

</p> 

</div> */}

          {/* <div className="mt-12">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-6">
              Trusted by 200+ Businesses
            </h3>

            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-75">
              <img
                src="https://placehold.co/120x40/f8f9fa/6c757d?text=InnovateCo"
                alt="InnovateCo Logo"
                className="h-8 transition hover:opacity-100"
              />

              <img
                src="https://placehold.co/120x40/f8f9fa/6c757d?text=FutureCorp"
                alt="FutureCorp Logo"
                className="h-8 transition hover:opacity-100"
              />

              <img
                src="https://placehold.co/120x40/f8f9fa/6c757d?text=ApexGlobal"
                alt="ApexGlobal Logo"
                className="h-8 transition hover:opacity-100"
              />
            </div>
          </div> */}
          <div className="mt-16 w-full py-10 overflow-hidden">
            <div className="container mx-auto px-6 text-center mb-8">
              <h3 className="text-sm font-bold text-gray-600 uppercase tracking-widest">
                Users of Reply Master AI
              </h3>
            </div>

            <div className="relative w-full overflow-hidden">
              {/* The Track 
            1. 'flex' puts items in a row
            2. 'w-max' ensures it doesn't wrap
            3. 'animate-scroll' applies our custom CSS animation
            4. 'hover:...' pauses the animation when mouse enters
          */}
              <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
                {[...logos, ...logos].map((logo, index) => (
                  <img
                    key={index}
                    src={logo.src}
                    alt={logo.alt}
                    className="w-[140px] h-[70px] mx-10 opacity-80 hover:opacity-100 transition"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-center items-center gap-6 text-gray-600 font-semibold">
            <span className="flex items-center">
              <i className="fas fa-shield-halved text-green-500 mr-2"></i>Secure
            </span>

            <span className="flex items-center">
              <i className="fas fa-shield-halved text-green-500 mr-2"></i>
              GDPR-Compliant
            </span>

            <span className="flex items-center">
              <i className="fas fa-shield-halved text-green-500 mr-2"></i>
              Facebook-Approved
            </span>
          </div>
        </div>
      </section>

      {/* Comparison Chart */}

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                The Smartest Choice for Your Business.
              </h2>

              <p className="text-gray-600 mb-4 text-lg">
                Stop wasting time & money. See how Reply Master AI stacks up.
              </p>

              <div className="w-full bg-gray-200 rounded-full h-4 mt-6">
                <div
                  className="bg-gradient-to-r from-violet-500 to-pink-500 h-4 rounded-full"
                  style={{ width: "80%" }}
                ></div>
              </div>

              <p className="text-right mt-2 font-semibold text-violet-600">
                80% of messages businesses usually automate
              </p>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg shadow-lg border border-gray-200 text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4 font-bold">Feature</th>

                    <th className="p-4 font-bold text-center gradient-text">
                      Reply Master AI
                    </th>

                    <th className="p-4 font-bold text-center">Human Agent</th>

                    <th className="p-4 font-bold text-center">Other Tools</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-t">
                    <td className="p-4">Cost-Effectiveness</td>

                    <td className="p-4 text-center text-green-500 font-bold">
                      High
                    </td>

                    <td className="p-4 text-center text-red-500">Low</td>

                    <td className="p-4 text-center">Medium</td>
                  </tr>

                  <tr className="border-t">
                    <td className="p-4">24/7 Availability</td>

                    <td className="p-4 text-center">
                      <i className="fas fa-check-circle text-green-500"></i>
                    </td>

                    <td className="p-4 text-center">
                      <i className="fas fa-times-circle text-red-500"></i>
                    </td>

                    <td className="p-4 text-center">
                      <i className="fas fa-check-circle text-green-500"></i>
                    </td>
                  </tr>

                  <tr className="border-t">
                    <td className="p-4">Ease of Use</td>

                    <td className="p-4 text-center">
                      <i className="fas fa-check-circle text-green-500"></i>
                    </td>

                    <td className="p-4 text-center">Training Req.</td>

                    <td className="p-4 text-center">Complex Setup</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Sandbox */}

      <section id="demo-sandbox" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Try It Yourself!
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Get a feel for our AI. Type a message below or go to our full
            interactive demo page.
          </p>

          <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl border border-gray-200 shadow-lg">
            <div className="text-left mb-4 p-3 bg-gray-200 rounded-lg max-w-xs">
              <p>Wow, I love this new product! Is it available in Canada?</p>
            </div>

            <div className="text-left mb-4 p-3 bg-violet-500 text-white rounded-lg max-w-md ml-auto">
              <p>
                <i className="fas fa-robot mr-2"></i>Thanks for the kind words!
                We're excited to bring it to Canada soon. Stay tuned!
              </p>
            </div>

            <button
              onClick={handleChangeTryDemo}
              className="font-bold text-violet-600 hover:text-violet-800 transition"
            >
              Go to Full Interactive Demo{" "}
              <i className="fas fa-arrow-right ml-1"></i>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}

      <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="faq-item bg-gray-50 p-6 rounded-lg border transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left font-semibold text-lg cursor-pointer text-gray-900"
                >
                  {faq.question}

                  {openIndex === index ? (
                    <FaChevronUp className="text-gray-600 transition-transform duration-300" />
                  ) : (
                    <FaChevronDown className="text-gray-600 transition-transform duration-300" />
                  )}
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openIndex === index ? "max-h-40 mt-4" : "max-h-0"
                  }`}
                >
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}

      <section className="py-20 bg-gradient-to-r from-violet-600 to-pink-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">
            Ready to Automate Your Social Media Replies?
          </h2>

          <p className="text-lg text-violet-200 max-w-2xl mx-auto my-6">
            Join 1,000+ businesses saving time with Reply Master AI.
          </p>

          <button
            onClick={handleChangeSignUp}
            className="bg-white text-violet-600 font-bold py-4 px-10 rounded-lg text-xl transition transform hover:scale-105 shadow-2xl"
          >
            Start Free Trial Today
          </button>
        </div>
      </section>
    </>
  );
};

export default HomePage;
