//src/app/login/page.tsx

"use client";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Facebook, MessageCircle } from "lucide-react";
import {
  FaFacebook,
  FaGoogle,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { useRouter } from "next/navigation";
const MainSignInComponent: React.FC = () => {
  const router = useRouter();
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    // console.log("Attempting");
    // localStorage.removeItem("fb_user_code");
  }, []);

  const handleFacebookLogin = async () => {
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/check-login-expire`
    );

    // url.searchParams.append("createdBy", email);

    const response = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // correct placement

      // No body in GET requests
    });

    if (response.ok) {
      const data = await response.json();
      // console.log("postId", data?.data);
      if (data.status === 200) {
        // console.log("data main sing in page go to dashboard direct", data);
        localStorage.setItem("replymasterai", "true");
        router.push("/dashboard");
      } else {
        const clientId = process.env.NEXT_PUBLIC_FB_APP_ID;
        // console.log("clientId", process.env.NEXT_PUBLIC_FB_APP_ID);

        const redirectUri = `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`;

        const scope = [
          "pages_manage_metadata",
          "pages_read_engagement",
          "pages_manage_engagement",
          // "pages_manage_posts",
          // "pages_messaging",
          "pages_read_user_content",
          "public_profile",
          "pages_show_list",
          "email",
        ].join(",");

        window.location.href = `https://www.facebook.com/v23.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&auth_type=rerequest`;
      }
    } else {
      router.push("/auth/signin");
    }
  };

  const handleLogout = () => {
    // setIsLoading(true);
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/logout`, {
      method: "POST",
      credentials: "include", // correct placement
      headers: {
        "Content-Type": "application/json",
      },
      // body: JSON.stringify({ email: email }), // body must be a JSON string
    })
      .then((response) => {
        if (!response.ok) {
          // setIsLoading(false);
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        // setIsLoading(false);
        localStorage.clear();
        window.location.replace("/auth/signin");
      })
      .catch((error) => {
        console.error("Error:", error);
        // setIsLoading(false);
      });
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
  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <nav className="gradient-bg-hero shadow-md py-4">
          <div className="container mx-auto flex justify-between items-center px-4">
            <Link href="/" className="inline-block">
              <img
                src="/Logo.svg"
                alt="Reply Master AI Logo"
                className="h-8 w-auto"
              />
            </Link>

            <button
              onClick={handleLogout}
              className="text-sm text-white hover:underline"
            >
              <span className="font-bold">Logout</span>
            </button>
          </div>
        </nav>

        <main className="flex-grow flex items-center justify-center p-4">
          <div className="w-full max-w-5xl">
            <div className="bg-white shadow-2xl rounded-xl overflow-hidden">
              <div className="p-8 md:p-12 flex flex-col items-center text-center">
                <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-4">
                  Connect Your Facebook Page
                </h1>
                <p className="text-base lg:text-lg text-gray-600 max-w-3xl">
                  Get started in under 60 seconds.
                </p>
                <p className="mb-8 ">
                  We're using Facebook's official API to securely connect your
                  page.
                </p>
                {/* --- TrustBuildingSection Inlined --- */}
                <div className="w-full max-w-4xl mb-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left text-gray-700">
                    <div className="flex items-start">
                      {/* CheckIcon Inlined */}
                      <div className="text-green-500 w-6 h-6 mr-3 flex-shrink-0">
                        <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-center">
                          <div className="w-2 h-3 border-b-2 border-r-2 border-current transform rotate-45 -translate-y-px"></div>
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">What we need</p>
                        <p className="text-sm">
                          Access to your business pages to read and reply to
                          comments.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      {/* XIcon Inlined */}
                      <div className="text-red-500 w-6 h-6 mr-3 flex-shrink-0">
                        <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-center relative">
                          <div className="absolute w-3 h-[2px] bg-current transform rotate-45"></div>
                          <div className="absolute w-3 h-[2px] bg-current transform -rotate-45"></div>
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">What we don't do</p>
                        <p className="text-sm">
                          We will never post on your personal timeline or access
                          your private information.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      {/* LockIcon Inlined */}
                      <div className="text-blue-500 w-8 h-8 mr-3 flex-shrink-0">
                        <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-end flex-col p-1 pb-1.5">
                          <div className="w-3 h-2 border-2 border-current rounded-t-full border-b-0 -mb-px"></div>
                          <div className="w-4 h-3 bg-current rounded-sm"></div>
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Peace of mind</p>
                        <p className="text-sm">
                          You can revoke access to our app at any time directly
                          from your Facebook settings.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full max-w-3xl mb-6">
                  <div className="p-8 h-64 md:h-80 relative">
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover rounded-xl"
                      playsInline
                      controls
                      muted={isMuted}
                      poster="https://placehold.co/640x360/cccccc/ffffff?text=Login+Video"
                    >
                      <source src="/fb_login.mp4" type="fb_login/mp4" />
                      Your browser does not support the video tag.
                    </video>

                    {isMuted && (
                      <button
                        onClick={handleUnmute}
                        className="absolute bottom-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-md shadow-lg hover:bg-yellow-600 transition"
                      >
                        Unmute
                      </button>
                    )}
                  </div>
                </div>

                <h2 className="text-2xl font-semibold text-gray-700 mb-4 text-center">
                  Connect With
                </h2>
                <div className="w-full max-w-5xl flex flex-row flex-wrap justify-center items-center gap-4">
                  <button
                    onClick={handleFacebookLogin}
                    className="flex-1 min-w-[140px] max-w-[300px] flex items-center justify-center py-3 px-4 rounded-lg shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-[#1877F2] text-white hover:bg-[#166FE5] focus:ring-[#1877F2]"
                  >
                    <FaFacebook size={20} className="mr-3" />
                    Facebook
                  </button>
                </div>

                <div className="mt-4 text-center text-gray-400 text-sm">
                  More platforms coming soon
                  <div className="w-full max-w-5xl flex flex-row flex-wrap justify-center items-center gap-4 mt-5">
                    <button
                      disabled
                      className="flex-1 min-w-[160px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaWhatsapp size={22} className="mr-2" /> WhatsApp
                      {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700 ">
                        Coming Soon
                      </span> */}
                    </button>

                    <button
                      disabled
                      className="flex-1 min-w-[140px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaGoogle size={22} className="mr-2" />
                      <span className="mr-6">Google</span>
                      {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                    </button>

                    <button
                      disabled
                      className="flex-1 min-w-[140px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaInstagram size={22} className="mr-2" /> Instagram
                      {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                    </button>

                    <button
                      disabled
                      className="flex-1 min-w-[140px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaYoutube size={22} className="mr-2" /> YouTube
                      {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default MainSignInComponent;
