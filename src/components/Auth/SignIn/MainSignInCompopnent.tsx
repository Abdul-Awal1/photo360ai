//src/app/login/page.tsx

"use client";
import React, { useEffect, useState } from "react";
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
          <div className="w-full max-w-4xl">
            <div className="bg-white shadow-2xl rounded-xl md:grid md:grid-cols-2 overflow-hidden">
              <div className="hidden md:flex flex-col items-center justify-center p-12 gradient-bg-hero text-white">
                <MessageCircle
                  size={100}
                  className="mb-6 opacity-75"
                  strokeWidth={1.5}
                />
                <h1 className="text-4xl font-bold mb-3 text-center">
                  Welcome back!
                </h1>
                <p className="text-lg text-center opacity-90">
                  Let&apos;s get you signed in to manage your pages.
                </p>
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="md:hidden text-center mb-8">
                  <MessageCircle
                    size={60}
                    className="mx-auto mb-4 text-blue-500"
                    strokeWidth={1.5}
                  />
                  <h1 className="text-3xl font-bold mb-2 text-gray-800">
                    Welcome back!
                  </h1>
                  <p className="text-gray-600">Let&apos;s get you signed in.</p>
                </div>

                <h2 className="text-2xl font-semibold text-gray-700 mb-8 text-center">
                  Connect With
                </h2>

                <button
                  onClick={handleFacebookLogin}
                  // disabled={!(agreedToTerms && agreedToPrivacy)}
                  className={`w-full flex items-center justify-center py-3 px-4 rounded-lg shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    // agreedToTerms && agreedToPrivacy
                    "bg-[#1877F2] text-white hover:bg-[#166FE5] focus:ring-[#1877F2]"
                    // : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
                >
                  <FaFacebook size={20} className="mr-3" />
                  Facebook
                </button>

                {/* Coming soon buttons */}
                <button
                  disabled
                  className="w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group mb-2 mt-2"
                >
                  <FaWhatsapp size={22} className="mr-2" /> WhatsApp
                  <span className="absolute top-1 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                    Coming Soon
                  </span>
                </button>
                <button
                  disabled
                  className="w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group mb-2 mt-2"
                >
                  <FaGoogle size={22} className="mr-2" />
                  <span className="mr-6">Google</span>

                  <span className="absolute top-1 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                    Coming Soon
                  </span>
                </button>

                <button
                  disabled
                  className="w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group mb-2 mt-2"
                >
                  <FaInstagram size={22} className="mr-2" /> Instagram
                  <span className="absolute top-1 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                    Coming Soon
                  </span>
                </button>

                <button
                  disabled
                  className="w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group mb-2 mt-2"
                >
                  <FaYoutube size={22} className="mr-2" /> YouTube
                  <span className="absolute top-1 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                    Coming Soon
                  </span>
                </button>

                {/* <div className="space-y-4 text-sm text-gray-600 mb-6 mt-6">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                      />
                      <span>Agree to Terms of Service</span>
                    </label>

                    <button
                      // onClick={() => setIsTermsModalOpen(true)}
                      onClick={() => window.open("/terms", "_blank")}
                      className="text-blue-600 hover:underline text-sm">
                      Read now
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedToPrivacy}
                        onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                      />
                      <span>Agree to Privacy Policy</span>
                    </label>
                    <button
                      // onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                      onClick={() => window.open("/privacy", "_blank")}
                      className="text-blue-600 hover:underline text-sm">
                      Read now
                    </button>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default MainSignInComponent;
