// File: src/app/login/page.tsx
// --- NEW FILE: Login Page (created in a previous command) ---
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Facebook, MessageCircle } from "lucide-react";
import { FaFacebook, FaFacebookF } from "react-icons/fa6";
import staticPath from "@/utils/staticPath";
import TermsOfServicePopUpComponenet from "./TermsOfServicePopUpComponenet";
import TermsandConditionModalComponent from "./TermsandConditionModalComponent";
import PrivacyPolicyModalComponent from "./PrivacyPolicyModalComponent";
import PrivacyPolicyPopUpComponenet from "./PrivacyPolicyPopUpComponenet";

const MainSignInComponent: React.FC = () => {
  useEffect(() => {
    console.log("Attempting");
    localStorage.removeItem("fb_user_code");
  }, []);
  const handleFacebookLogin = () => {
    console.log(
      "Attempting Facebook login...",
      localStorage.getItem("fb_user_code")
    );

    //  alert("Facebook login functionality to be implemented.");
    //const clientId = process.env.FB_APP_ID;
    //const clientId = 1446178920087640;
    const clientId = process.env.NEXT_PUBLIC_FB_APP_ID;
    console.log("clientId", process.env.NEXT_PUBLIC_FB_APP_ID);

    const redirectUri = `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`;

    const scope = [
      "pages_manage_metadata",
      "pages_read_engagement",
      "pages_manage_engagement",
      "pages_manage_posts",
      // "pages_messaging",
      "pages_read_user_content",
      "public_profile",
      "pages_show_list",
      "email",
    ].join(",");
    // window.open(
    //   `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`,
    //   "_blank"
    // );
    window.location.href = `https://www.facebook.com/v23.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&auth_type=rerequest`;
  };
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <nav className="bg-white shadow-sm py-4">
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
        </nav>

        <main className="flex-grow flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            <div className="bg-white shadow-2xl rounded-xl md:grid md:grid-cols-2 overflow-hidden">
              <div className="hidden md:flex flex-col items-center justify-center p-12 bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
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
                  Sign in to Reply Master AI
                </h2>

                <button
                  onClick={handleFacebookLogin}
                  disabled={!(agreedToTerms && agreedToPrivacy)}
                  className={`w-full flex items-center justify-center py-3 px-4 rounded-lg shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    agreedToTerms && agreedToPrivacy
                      ? "bg-[#1877F2] text-white hover:bg-[#166FE5] focus:ring-[#1877F2]"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
                >
                  <FaFacebook size={20} className="mr-3" />
                  Sign in With Facebook
                </button>
                <div className="space-y-4 text-sm text-gray-600 mb-6 mt-6">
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
                      onClick={() => setIsTermsModalOpen(true)}
                      className="text-blue-600 hover:underline text-sm"
                    >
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
                      onClick={() => setIsPrivacyModalOpen(true)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Read now
                    </button>
                  </div>
                </div>
                {/* --- START OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
                {/* <p className="text-center text-sm text-gray-600 mt-8">
                New to Reply Master AI?{" "}
                <Link
                  href="/auth/signup"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Sign up
                </Link>
              </p> */}
                {/* --- END OF CODE MODIFIED FOR SIGNUP PAGE LINK --- */}
              </div>
            </div>
          </div>
        </main>

        {/* <footer className="py-8 text-center">
        <div className="container mx-auto px-4 text-sm text-gray-500">
          <Link href="/terms-of-service" className="hover:underline mx-2">
            Terms of Service
          </Link>
          <span className="opacity-50">|</span>
          <Link href="/privacy-policy" className="hover:underline mx-2">
            Privacy Policy
          </Link>
        </div>
      </footer> */}
      </div>
      <TermsandConditionModalComponent
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
        title="Terms of Service"
      >
        {/* This is correct: You're rendering your specific terms component inside the generic Modal */}
        <TermsOfServicePopUpComponenet />
      </TermsandConditionModalComponent>

      <PrivacyPolicyModalComponent
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        title="Privacy Policy"
      >
        {/* This is correct: You're rendering your specific terms component inside the generic Modal */}
        <PrivacyPolicyPopUpComponenet />
      </PrivacyPolicyModalComponent>
    </>
  );
};

export default MainSignInComponent;
