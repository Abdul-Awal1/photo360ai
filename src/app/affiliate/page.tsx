"use client";
import React, { useState } from "react";
import DashboardPage from "@/components/Affiliate/DashboardPage";
import LoginPage from "@/components/Affiliate/LoginPage";
import SignupPage from "@/components/Affiliate/SignupPage";
import Header from "@/components/Affiliate/Header";
import HeroSection from "@/components/Affiliate/HeroSection";
import HowItWorksSection from "@/components/Affiliate/HowItWorksSection";
import KeyFeaturesSection from "@/components/Affiliate/KeyFeaturesSection";
import TermsSection from "@/components/Affiliate/TermsSection";
import CommissionTiersSection from "@/components/Affiliate/CommissionTiersSection";
import FaqSection from "@/components/Affiliate/FaqSection";
import FinalCTA from "@/components/Affiliate/FinalCTA";
import Footer from "@/components/LandingPageVersiontwo/Footer";
import FloatingChatbot from "@/components/LandingPageVersiontwo/FloatingChatbot";
// import Footer from "@/components/Affiliate/Footer";

// --- Main App Component ---
const Page: React.FC = () => {
  const [view, setView] = useState("home"); // 'home', 'login', 'signup', 'dashboard'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("");

  const showLogin = () => setView("login");
  const showSignup = () => setView("signup");
  const showHome = () => {
    setView("home");
    setIsLoggedIn(false);
  };
  const showDashboard = () => {
    setIsLoggedIn(true);
    setView("dashboard");
  };

  if (isLoggedIn && view === "dashboard") {
    return <DashboardPage onLogout={showHome} />;
  }

  if (view === "login") {
    return (
      <LoginPage
        onShowSignup={showSignup}
        onGoHome={showHome}
        onLoginSuccess={showDashboard}
      />
    );
  }

  if (view === "signup") {
    return (
      <SignupPage
        onShowLogin={showLogin}
        onGoHome={showHome}
        onSignupSuccess={showDashboard}
      />
    );
  }

  return (
    <div className="bg-gray-50 text-slate-800 font-sans">
      <Header />
      <main>
        <HeroSection onLoginClick={showLogin} onSignupClick={showSignup} />
        <HowItWorksSection />
        <KeyFeaturesSection />
        <CommissionTiersSection />
        <TermsSection />
        <FaqSection />
        <FinalCTA onSignupClick={showSignup} />
      </main>
      <Footer setCurrentPage={setCurrentPage} />
      <FloatingChatbot />
    </div>
  );
};
export default Page;
