"use client";
import React from "react";
import {
  Send,
  Menu,
  X,
  ChevronDown,
  ArrowLeft,
  MoreVertical,
  Smile,
  Paperclip,
  Mic,
  CheckCheck,
  ShieldAlert,
  Ban,
  Languages,
  Pin,
  TrendingUp,
  CalendarCheck,
  Filter,
  Bot,
  ListTodo,
  HeartHandshake,
  Users,
} from "lucide-react";
import { FaShieldHalved } from "react-icons/fa6";
import { FiCheck } from "react-icons/fi";
import Link from "next/link";
const PlatformTelegramPage = () => {
  const handleChangeSignUp = () => {
    window.open("/auth/signup", "_blank");
  };
  // Custom Telegram Icons (SVGs) since Lucide doesn't have brand icons
  const TelegramIcon = ({ className }) => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.361 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.751-.244-1.349-.374-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.477-1.635.099-.002.321.023.465.141.119.098.152.228.166.331.016.117.025.328.016.516z" />
    </svg>
  );
  const colors = {
    telegram: "#24A1DE",
    telegramDark: "#208bbd",
    telegramBg: "#87a2b9",
    telegramLight: "#E3F2FD",
  };
  const FeatureCard = ({ icon, title, desc, colorClass }) => {
    return (
      <div className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
        <div
          className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4 ${colorClass}`}
        >
          {icon}
        </div>
        <h3 className="text-lg font-bold mb-2 text-slate-900">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
      </div>
    );
  };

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

      <header className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-3 py-1 bg-blue-50 text-[#24A1DE] text-xs font-bold rounded-full mb-4 uppercase tracking-wide border border-blue-100">
              For Crypto, Support, & Communities
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
              Manage 100k Members <br />
              <span style={{ color: colors.telegram }}>
                Without Breaking a Sweat
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto leading-relaxed">
              The AI that understands your Telegram group's chaos. It welcomes,
              filters spam, and answers investor questions 24/7.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={handleChangeSignUp}
                className="px-8 py-3.5 text-white font-bold rounded-full shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                style={{ backgroundColor: colors.telegram }}
              >
                <TelegramIcon className="w-5 h-5" /> Add to Group
              </button>
              <button className="px-8 py-3.5 bg-white text-slate-600 font-bold rounded-full border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm">
                See Demo
              </button>
            </div>
          </div>

          <div className="max-w-sm mx-auto relative z-20">
            <div className="bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-900/10">
              <div className="bg-white rounded-[2.5rem] overflow-hidden relative h-[600px] flex flex-col">
                <div
                  className="p-4 pt-10 text-white flex items-center gap-3 shadow-md z-10"
                  style={{ backgroundColor: colors.telegram }}
                >
                  <ArrowLeft size={20} className="cursor-pointer" />
                  <div
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-lg"
                    style={{ color: colors.telegram }}
                  >
                    R
                  </div>
                  <div className="flex-1 cursor-pointer">
                    <div className="font-bold text-sm leading-tight">
                      Reply Master Official
                    </div>
                    <div className="text-xs text-blue-100">
                      12,405 subscribers
                    </div>
                  </div>
                  <MoreVertical size={20} className="cursor-pointer" />
                </div>

                {/* Chat Area */}
                <div
                  className="flex-1 p-3 space-y-3 overflow-y-auto"
                  style={{
                    backgroundColor: colors.telegramBg,
                  }}
                >
                  {/* Date Tag */}
                  <div className="flex justify-center mb-4">
                    <span className="bg-black/20 text-white text-xs px-2 py-0.5 rounded-full font-medium backdrop-blur-sm shadow-sm">
                      Today
                    </span>
                  </div>

                  {/* User Msg 1 */}
                  <div className="flex gap-2 max-w-[85%] group">
                    <div className="w-8 h-8 rounded-full bg-purple-500 flex-shrink-0 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                      M
                    </div>
                    <div
                      className="bg-white p-2.5 relative shadow-sm"
                      style={{ borderRadius: "12px 12px 12px 0" }}
                    >
                      <div className="text-xs font-bold text-purple-600 mb-0.5 cursor-pointer hover:underline">
                        Mike T.
                      </div>
                      <div className="text-sm text-slate-800 leading-snug">
                        Is the staking pool live yet? Also, beware of admins
                        DMing you first!
                      </div>
                      <div className="text-[10px] text-slate-400 text-right mt-1">
                        10:02 AM
                      </div>
                    </div>
                  </div>

                  {/* User Msg 2 (Foreign) */}
                  <div className="flex gap-2 max-w-[85%] group">
                    <div className="w-8 h-8 rounded-full bg-orange-500 flex-shrink-0 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                      L
                    </div>
                    <div
                      className="bg-white p-2.5 relative shadow-sm"
                      style={{ borderRadius: "12px 12px 12px 0" }}
                    >
                      <div className="text-xs font-bold text-orange-600 mb-0.5 cursor-pointer hover:underline">
                        Luiz
                      </div>
                      <div className="text-sm text-slate-800 leading-snug">
                        Quando será o lançamento? 🇧🇷
                      </div>
                      <div className="text-[10px] text-slate-400 text-right mt-1">
                        10:03 AM
                      </div>
                    </div>
                  </div>

                  {/* Bot Reply */}
                  <div className="flex gap-2 max-w-[90%] ml-auto justify-end">
                    <div
                      className="p-2.5 relative shadow-sm"
                      style={{
                        backgroundColor: colors.telegramLight,
                        borderRadius: "12px 12px 0 12px",
                      }}
                    >
                      <div className="flex justify-between items-center mb-1 gap-4">
                        <span
                          className="text-xs font-bold"
                          style={{ color: colors.telegram }}
                        >
                          Reply Master AI
                        </span>
                        <span className="text-[10px] text-slate-400 bg-white/60 px-1 rounded backdrop-blur-sm">
                          Admin
                        </span>
                      </div>
                      <div className="text-sm text-slate-800 mb-1 leading-snug">
                        Hey Luiz! The launch is next Friday. 🚀
                        <div
                          className="mt-1.5 text-slate-500 text-xs italic border-l-2 pl-2"
                          style={{ borderColor: colors.telegram }}
                        >
                          Translated from Portuguese: "When will the launch be?"
                        </div>
                      </div>
                      <div
                        className="text-[10px] text-right flex justify-end items-center gap-1"
                        style={{ color: colors.telegram }}
                      >
                        10:03 AM <CheckCheck size={12} />
                      </div>
                    </div>
                  </div>

                  {/* Bot Safety Warning */}
                  <div className="flex gap-2 max-w-[90%] ml-auto justify-end">
                    <div
                      className="p-2.5 relative bg-white border border-red-100 shadow-sm"
                      style={{ borderRadius: "12px 12px 0 12px" }}
                    >
                      <div className="flex justify-between items-center mb-1 gap-4">
                        <span className="text-xs font-bold text-red-500 flex items-center gap-1">
                          <ShieldAlert size={12} /> Security Alert
                        </span>
                      </div>
                      <div className="text-sm text-slate-800 leading-snug">
                        <strong>Reminder:</strong> Admins will NEVER DM you
                        first. If someone messages you claiming to be support,
                        block them immediately.
                      </div>
                      <div className="text-[10px] text-slate-400 text-right flex justify-end items-center gap-1 mt-1">
                        10:03 AM{" "}
                        <CheckCheck
                          size={12}
                          style={{ color: colors.telegram }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Input Area */}
                <div className="bg-white p-2 flex items-center gap-3 border-t border-slate-100">
                  <Smile
                    size={24}
                    className="text-slate-400 cursor-pointer hover:text-slate-600 transition-colors"
                  />
                  <div className="flex-1 text-slate-400 text-sm cursor-text">
                    Message...
                  </div>
                  <Paperclip
                    size={24}
                    className="text-slate-400 transform -rotate-45 cursor-pointer hover:text-slate-600 transition-colors"
                  />
                  <Mic
                    size={24}
                    className="text-slate-400 cursor-pointer hover:text-slate-600 transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Why Telegram Communities Love Us
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="flex gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Ban size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Anti-Scam Intelligence
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We instantly delete messages containing known scam links
                  ("wallets-connect-verify.com") and ban users with "Admin" in
                  their name who aren't real admins.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Languages size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  90+ Language Translation
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Your community is global. The bot auto-detects foreign
                  languages, translates the query, answers it, and translates
                  the answer back.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Pin size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Smart Pins & Announcements
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Schedule announcements. The bot pins them for a set duration
                  and unpins them automatically when the event is over.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-green-100 text-green-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <TrendingUp size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Activity Analytics</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  See who your most active members are, what time your group is
                  most active, and track sentiment over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Features Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="font-bold uppercase tracking-wider text-xs bg-blue-50 px-3 py-1 rounded-full"
              style={{ color: colors.telegram }}
            >
              Key Features
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-4">
              Complete Toolkit for Telegram Admins
            </h2>
            <p className="text-slate-600 mt-2">
              Everything you need to grow from 10 to 100,000 members safely.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <FeatureCard
              icon={<CalendarCheck size={28} />}
              title="Recurring Posts"
              desc="Set up daily or weekly messages to remind users of rules, ongoing sales, or community events."
              colorClass="bg-blue-100 text-[#24A1DE]"
            />
            <FeatureCard
              icon={<Filter size={28} />}
              title="Smart Filters"
              desc="Automatically delete messages containing forwarded links, specific keywords, or large media files."
              colorClass="bg-green-100 text-green-600"
            />
            <FeatureCard
              icon={<Bot size={28} />}
              title="Bot Fighter"
              desc="Our proprietary algorithm detects user-bots and mass-join raids, kicking them instantly."
              colorClass="bg-purple-100 text-purple-600"
            />
            <FeatureCard
              icon={<ListTodo size={28} />}
              title="Command Builder"
              desc={
                <span>
                  Create custom commands like{" "}
                  <code className="bg-slate-100 px-1 rounded text-slate-800">
                    /price
                  </code>{" "}
                  or{" "}
                  <code className="bg-slate-100 px-1 rounded text-slate-800">
                    /website
                  </code>{" "}
                  that trigger rich responses.
                </span>
              }
              colorClass="bg-orange-100 text-orange-600"
            />
            <FeatureCard
              icon={<HeartHandshake size={28} />}
              title="Welcome & Rules"
              desc="Send a self-destructing welcome message to new members with a button to accept group rules."
              colorClass="bg-pink-100 text-pink-600"
            />
            <FeatureCard
              icon={<Users size={28} />}
              title="User Reputation"
              desc="Track user warnings across sessions. Automatically mute users after 3 strikes."
              colorClass="bg-indigo-100 text-indigo-600"
            />
          </div>
        </div>
      </section>

      {/* Final CTA (Adopted style from PlatformInstagramPage Final CTA) */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
          <h2 className="text-4xl font-extrabold mb-4">
            Ready to Automate Your Telegram Group?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Stop manually handling spam and answering the same questions. Let
            Reply Master AI manage your community 24/7.
          </p>
          <button
            onClick={handleChangeSignUp}
            className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
          >
            Start today at replymaster.ai
          </button>
          <p className="mt-6 text-blue-200 text-xl font-medium">
            One dashboard. One AI. Complete Telegram engagement.
          </p>
        </div>
      </section>
    </div>
  );
};
export default PlatformTelegramPage;
