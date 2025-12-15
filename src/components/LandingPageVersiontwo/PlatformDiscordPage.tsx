"use client";
import React, { useState, useEffect } from "react";
import {
  Bot,
  Sparkles,
  ShieldCheck,
  Ticket,
  Layers,
  Wand2,
  UserCheck,
  PieChart,
  Star,
  Megaphone,
  Gavel,
  ArrowRight,
  ChevronDown,
  Check,
  Hash,
  Phone,
  Video,
  Pin,
  Users,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
const PlatformDiscordPage = () => {
  const handleChangeSignUp = () => {
    window.open("/auth/signup", "_blank");
  };
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="font-sans text-slate-800 bg-white antialiased overflow-x-hidden min-h-screen">
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-58 h-8"
            />
          </Link>
          <Link href="/" className="text-sm text-white hover:underline">
            Back to Home
          </Link>
        </div>
      </nav>

      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#f6f6f6]">
        {/* Background Icons */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
          <svg
            className="absolute lg:top-16 left-[150px] sm:left-[250px] md:left-[320px] lg:left-10 2xl:left-[250px] w-32 h-32"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037 13.48 13.48 0 0 0-1.044 2.153 18.232 18.232 0 0 0-4.62 0 13.504 13.504 0 0 0-1.042-2.153.076.076 0 0 0-.078-.037 19.775 19.775 0 0 0-4.887 1.515.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Hero Text */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5865F2]/10 border border-[#5865F2]/20 text-[#5865F2] font-bold text-sm mb-6 animate-pulse">
                <Sparkles size={16} /> The #1 AI Moderator Bot
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
                Make Your Discord <br />
                <span className="text-[#5865F2]">Self-Driving</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Stop answering the same questions 100 times a day. Reply Master
                AI learns your server's context to answer questions, resolve
                tickets, and ban trolls instantly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="px-8 py-4 bg-[#5865F2] hover:bg-[#404EED] text-white text-lg font-bold rounded-xl shadow-xl shadow-[#5865F2]/20 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3">
                  {/* Discord Icon SVG */}
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037 13.48 13.48 0 0 0-1.044 2.153 18.232 18.232 0 0 0-4.62 0 13.504 13.504 0 0 0-1.042-2.153.076.076 0 0 0-.078-.037 19.775 19.775 0 0 0-4.887 1.515.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  Add to Server
                </button>
                <button className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 text-lg font-bold rounded-xl border border-slate-200 shadow-sm transition-all flex items-center justify-center gap-2">
                  View Features
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-500 flex items-center justify-center lg:justify-start">
                <ShieldCheck size={16} className="text-green-500 mr-1.5" />{" "}
                Verified Bot • Used in 10,000+ Servers
              </p>
            </div>

            {/* Dark Mode Discord UI Mockup */}
            <div className="lg:w-1/2 w-full perspective-1000 hidden md:block">
              <div className="glass-panel rounded-xl shadow-2xl p-0 overflow-hidden text-[#DBDEE1] font-sans transform rotate-y-6 hover:rotate-0 transition-all duration-500 border border-[#1e1f22]">
                {/* Title Bar */}
                <div className="bg-[#2B2D31] p-3 flex items-center border-b border-[#1F2023]">
                  <div className="text-xl mr-4 text-slate-400">
                    <Hash size={20} />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">
                      support-tickets
                    </div>
                    <div className="text-xs text-slate-400">
                      Where AI solves problems
                    </div>
                  </div>
                  <div className="ml-auto flex gap-4 text-slate-400">
                    <Phone size={20} />
                    <Video size={20} />
                    <Pin size={20} />
                    <Users size={20} />
                  </div>
                </div>

                {/* Chat Area */}
                <div className="bg-[#313338] p-4 space-y-6 h-[400px] overflow-y-auto custom-scrollbar">
                  {/* Message 1 */}
                  <div className="flex gap-4 group hover:bg-[#2e3035] p-2 rounded -mx-2 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-indigo-500 flex-shrink-0 flex items-center justify-center text-white font-bold">
                      U
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-white font-medium hover:underline cursor-pointer">
                          User123
                        </span>
                        <span className="text-xs text-slate-400">
                          Today at 2:00 PM
                        </span>
                      </div>
                      <div className="text-slate-300 mt-1">
                        I can't seem to verify my wallet for the NFT holder
                        role. It keeps giving me a 404 error.
                      </div>
                    </div>
                  </div>

                  {/* Bot Reply */}
                  <div className="flex gap-4 bg-[#2B2D31]/50 p-2 rounded -mx-2 border-l-4 border-[#5865F2]">
                    <div className="w-10 h-10 rounded-full bg-[#5865F2] flex-shrink-0 flex items-center justify-center text-white text-xs mt-1">
                      <Bot size={24} />
                    </div>
                    <div className="w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-medium">
                          Reply Master
                        </span>
                        <span className="bg-[#5865F2] text-white text-[10px] px-1.5 py-0.5 rounded-[3px] uppercase font-bold flex items-center gap-1">
                          <Check size={8} strokeWidth={4} /> BOT
                        </span>
                        <span className="text-xs text-slate-400">
                          Today at 2:00 PM
                        </span>
                      </div>
                      <div className="text-slate-300 text-sm">
                        Hi{" "}
                        <span className="text-[#5865F2] bg-[#5865F2]/10 hover:bg-[#5865F2]/20 cursor-pointer rounded px-0.5">
                          @User123
                        </span>
                        ! It looks like the API is undergoing maintenance. 🛠️
                        <br />
                        <br />
                        <strong>Try these steps:</strong>
                        <ol className="list-decimal ml-5 mt-1 text-slate-400 space-y-1">
                          <li>Clear your browser cache.</li>
                          <li>
                            Use the command{" "}
                            <code className="bg-[#1E1F22] px-1 py-0.5 rounded text-red-300 font-mono text-xs">
                              /verify force
                            </code>
                          </li>
                        </ol>
                        <br />
                        I've opened a ticket for you just in case:{" "}
                        <span className="text-blue-400 hover:underline cursor-pointer">
                          #ticket-942
                        </span>
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-2 mt-3">
                        <button className="bg-[#5865F2] hover:bg-[#4752C4] text-white px-3 py-1.5 rounded text-sm font-medium transition-colors">
                          View Ticket
                        </button>
                        <button className="bg-[#4E5058] hover:bg-[#6D6F78] text-white px-3 py-1.5 rounded text-sm font-medium transition-colors">
                          Docs
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">
              Native Discord Integration
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We don't just send messages. We use embeds, buttons, threads, and
              slash commands to make your server feel premium.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-[#5865F2]/30 transition-all hover:shadow-lg group">
              <div className="w-12 h-12 bg-[#5865F2]/10 rounded-xl flex items-center justify-center text-[#5865F2] mb-6 group-hover:scale-110 transition-transform">
                <Ticket size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                AI Support Tickets
              </h3>
              <p className="text-slate-600 leading-relaxed">
                The bot analyzes the ticket content instantly. If it knows the
                answer from your docs, it solves it and closes the ticket. If
                not, it tags a human mod.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-[#5865F2]/30 transition-all hover:shadow-lg group">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Raid Protection
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Detects mass pings, spam waves, and malicious links. The AI
                creates a "Lockdown Mode" automatically if spam thresholds are
                breached.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-[#5865F2]/30 transition-all hover:shadow-lg group">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                <Layers size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Thread Management
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Keeps channels clean by auto-creating threads for complex
                discussions. It archives old threads to keep your server
                performant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW Key Features Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#5865F2] font-bold tracking-wider uppercase text-sm">
              Key Features
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-2">
              Everything You Need to Run a Server
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {[
              {
                icon: <Wand2 size={20} />,
                color: "bg-blue-100 text-blue-600",
                title: "Custom Embed Builder",
                desc: "Design beautiful, rich messages with images, buttons, and dropdowns directly from our dashboard.",
              },
              {
                icon: <UserCheck size={20} />,
                color: "bg-green-100 text-green-600",
                title: "Verification Gates",
                desc: "Stop bots at the door with Captcha or button-based verification before they access your channels.",
              },
              {
                icon: <PieChart size={20} />,
                color: "bg-orange-100 text-orange-600",
                title: "Server Insights",
                desc: "Track member retention, active hours, and top chatters with professional-grade analytics.",
              },
              {
                icon: <Star size={20} />,
                color: "bg-pink-100 text-pink-600",
                title: "XP & Leveling",
                desc: "Gamify your community. Users earn XP for chatting and unlock special roles automatically.",
              },
              {
                icon: <Megaphone size={20} />,
                color: "bg-indigo-100 text-indigo-600",
                title: "Scheduled Events",
                desc: "Create Discord Events automatically and send reminders to specific roles before they start.",
              },
              {
                icon: <Gavel size={20} />,
                color: "bg-red-100 text-red-600",
                title: "Auto-Moderation",
                desc: "Set strict rules for bad words, caps lock, or external links. We warn, mute, or ban offenders instantly.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-4">
                <div
                  className={`w-10 h-10 rounded-lg ${feature.color} flex items-center justify-center flex-shrink-0`}
                >
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Step */}
      <section className="py-20 bg-[#5865F2] text-white overflow-hidden relative">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')",
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <h2 className="text-3xl font-black mb-4">
              Ready to upgrade your server?
            </h2>
            <p className="text-indigo-100 text-lg max-w-xl">
              Invite the bot now and get a 14-day free trial of the Premium
              plan. No credit card required.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleChangeSignUp}
              className="bg-white text-[#5865F2] px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-slate-100 transition-colors flex items-center gap-2"
            >
              Invite Bot <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
};
export default PlatformDiscordPage;
