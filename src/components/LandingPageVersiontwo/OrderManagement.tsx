"use client";
import React, { useState, useEffect } from "react";

import Link from "next/link";
const OrderManagement = () => {
  const MessageSquare = (props) => (
    <IconWrapper {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </IconWrapper>
  );
  const Mic = (props) => (
    <IconWrapper {...props}>
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
      <line x1="12" y1="19" x2="12" y2="23"></line>
      <line x1="8" y1="23" x2="16" y2="23"></line>
    </IconWrapper>
  );
  const ImageIcon = (props) => (
    <IconWrapper {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <circle cx="8.5" cy="8.5" r="1.5"></circle>
      <polyline points="21 15 16 10 5 21"></polyline>
    </IconWrapper>
  );
  const ShoppingCart = (props) => (
    <IconWrapper {...props}>
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </IconWrapper>
  );
  const CheckCircle = (props) => (
    <IconWrapper {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </IconWrapper>
  );
  const LayoutDashboard = (props) => (
    <IconWrapper {...props}>
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </IconWrapper>
  );
  const ArrowRight = (props) => (
    <IconWrapper {...props}>
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </IconWrapper>
  );
  const Globe = (props) => (
    <IconWrapper {...props}>
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"></path>
    </IconWrapper>
  );
  const Shield = (props) => (
    <IconWrapper {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </IconWrapper>
  );
  const FileText = (props) => (
    <IconWrapper {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </IconWrapper>
  );
  const IconWrapper = ({ children, className }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
  const Badge = ({ children, color = "blue" }) => {
    const colors = {
      blue: "bg-blue-100 text-blue-800",
      green: "bg-green-100 text-green-800",
      purple: "bg-purple-100 text-purple-800",
      orange: "bg-orange-100 text-orange-800",
      indigo: "bg-indigo-100 text-indigo-800",
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${colors[color]}`}
      >
        {children}
      </span>
    );
  };
  const steps = [
    {
      icon: <ImageIcon className="w-6 h-6 text-purple-400" />,
      title: "1. Visual Inquiry",
      desc: "Customer sends a photo. Computer Vision identifies the product instantly.",
    },
    {
      icon: <Mic className="w-6 h-6 text-pink-400" />,
      title: "2. Voice Intent",
      desc: "AI transcribes voice notes to understand questions or purchase intent.",
    },
    {
      icon: <ShoppingCart className="w-6 h-6 text-blue-400" />,
      title: "3. Auto-Checkout",
      desc: "Agent collects Name, Address, and Phone without leaving the chat.",
    },
    {
      icon: <LayoutDashboard className="w-6 h-6 text-green-400" />,
      title: "4. Dashboard Sync",
      desc: "Orders appear instantly in your Admin Dashboard for fulfillment.",
    },
  ];
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "user",
      content: "Do you have this in size 10?",
      media: "image",
      mediaUrl: "https://via.placeholder.com/150/3b82f6/ffffff?text=Sneaker",
    },
    {
      id: 2,
      type: "ai",
      content:
        "Yes! That is the Urban Runner in Red. We have Size 10 in stock. Price is $120.",
    },
  ]);

  useEffect(() => {
    // Simulating AI response delay
    const timer = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: 3,
          type: "user",
          content: "Great, I want to buy it.",
          media: "audio",
        },
        {
          id: 4,
          type: "ai",
          content:
            "Excellent choice! 👟 Please reply with your Name, Address, and Phone Number to confirm.",
        },
      ]);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  const features = [
    {
      title: "24/7 Availability",
      desc: "Never miss a lead. Your AI agent works round the clock to capture sales while you sleep.",
      icon: <CheckCircle className="text-green-500 w-6 h-6" />,
    },
    {
      title: "Multimodal Inputs",
      desc: "Process text, voice notes, and images seamlessly in the same conversation flow.",
      icon: <Mic className="text-purple-500 w-6 h-6" />,
    },
    {
      title: "Instant Inventory Check",
      desc: "AI connects to your catalog to give real-time stock updates and pricing.",
      icon: <ShoppingCart className="text-blue-500 w-6 h-6" />,
    },
    {
      title: "Smart Data Validation",
      desc: "Automatically verifies phone numbers and addresses before creating the order.",
      icon: <CheckCircle className="text-orange-500 w-6 h-6" />,
    },
    {
      title: "CRM Integration",
      desc: "Push customer data directly to HubSpot, Salesforce, or Google Sheets.",
      icon: <LayoutDashboard className="text-pink-500 w-6 h-6" />,
    },
    {
      title: "Human Handoff",
      desc: "AI detects complex queries and seamlessly alerts a human agent to take over.",
      icon: <MessageSquare className="text-indigo-500 w-6 h-6" />,
    },
  ];
  const handleChangeSignUp = () => {
    window.open("/auth/signup", "_blank");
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

      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 text-white">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-sm font-medium text-slate-300">
              Now supporting Voice & Image inputs
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Turn Chats into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Revenue
            </span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The AI Sales Agent that identifies products from photos, listens to
            voice notes, and collects orders automatically—24/7.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={handleChangeSignUp}
              className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-500 transition shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2"
            >
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-transparent border border-slate-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-800 transition">
              View Demo
            </button>
          </div>
        </div>
      </header>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge color="blue">Workflow</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 text-slate-900">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-4 border border-slate-100">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                {idx !== steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-4 text-slate-300">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Text Side */}
            <div className="lg:w-1/2">
              <Badge color="purple">Live Demo</Badge>
              <h2 className="text-4xl font-bold text-slate-900 mt-4 mb-6">
                See the AI in Action
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Experience the seamless flow from inquiry to order. Our AI
                handles multimodal inputs naturally, just like a human sales
                agent.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-slate-700 font-medium">
                    Recognizes product images instantly
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-slate-700 font-medium">
                    Understands voice notes & slang
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-slate-700 font-medium">
                    Zero-friction data collection
                  </span>
                </li>
              </ul>
            </div>

            {/* Phone Demo Side */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="w-[320px] h-[640px] border-[8px] border-slate-900 rounded-[3rem] bg-slate-100 relative shadow-2xl overflow-hidden">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>

                {/* Chat Header */}
                <div className="bg-white p-4 pt-10 border-b flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                    RM
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-900">
                      ReplyMaster AI
                    </div>
                    <div className="text-xs text-green-500 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{" "}
                      Online
                    </div>
                  </div>
                </div>

                {/* Chat Body */}
                <div className="p-4 space-y-4 h-full bg-slate-50 overflow-y-auto pb-20 no-scrollbar">
                  <div className="text-center text-xs text-slate-400 my-2">
                    Today
                  </div>

                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.type === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                          msg.type === "user"
                            ? "bg-blue-600 text-white rounded-br-none"
                            : "bg-white text-slate-800 shadow-sm rounded-bl-none border border-slate-100"
                        }`}
                      >
                        {msg.media === "image" && (
                          <div className="mb-2 rounded-lg overflow-hidden bg-black/10">
                            {/* In Next.js, use: <Image src={msg.mediaUrl} width={200} height={128} alt="User upload" className="w-full h-32 object-cover" /> */}
                            <img
                              src={msg.mediaUrl}
                              alt="User upload"
                              className="w-full h-32 object-cover"
                            />
                          </div>
                        )}
                        {msg.media === "audio" && (
                          <div className="flex items-center gap-2 bg-blue-500/20 px-2 py-1.5 rounded-lg mb-1">
                            <Mic className="w-3.5 h-3.5 animate-pulse" />{" "}
                            <span className="text-xs">
                              Voice Message (0:04)
                            </span>
                          </div>
                        )}
                        {msg.content}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="absolute bottom-0 w-full bg-white p-3 border-t flex items-center gap-2">
                  <Mic className="text-slate-400 w-5 h-5" />
                  <div className="flex-1 bg-slate-100 h-8 rounded-full px-3 text-xs flex items-center text-slate-400">
                    Type a message...
                  </div>
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-24 bg-slate-900 text-white relative overflow-hidden"
        id="dashboard"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge color="orange">Admin Control</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Manage Everything from One Dashboard
            </h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Every conversation is synced to your central command center.
              Review orders, update status, and track revenue in real-time.
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-2xl overflow-hidden max-w-5xl mx-auto">
            {/* Fake Browser Toolbar */}
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-700 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div className="ml-4 bg-slate-800 px-3 py-1 rounded text-xs text-slate-500 font-mono w-64">
                replymaster.ai/dashboard
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h3 className="text-2xl font-bold">Recent Orders</h3>
                  <p className="text-slate-400 text-sm">
                    You have 3 pending orders today
                  </p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-medium transition">
                  Export Data
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-slate-400 text-sm border-b border-slate-700">
                      <th className="pb-3 font-medium">Order ID</th>
                      <th className="pb-3 font-medium">Customer</th>
                      <th className="pb-3 font-medium">Channel</th>
                      <th className="pb-3 font-medium">Product</th>
                      <th className="pb-3 font-medium">Total</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      {
                        id: "#1024",
                        name: "Sarah Connor",
                        channel: "WhatsApp",
                        item: "Urban Runner (Red)",
                        price: "$120",
                        status: "Pending",
                      },
                      {
                        id: "#1023",
                        name: "John Wick",
                        channel: "Messenger",
                        item: "Tactical Suit",
                        price: "$450",
                        status: "Shipped",
                      },
                      {
                        id: "#1022",
                        name: "Tony Stark",
                        channel: "Web Chat",
                        item: "Nanotech Housing",
                        price: "$2,500",
                        status: "Delivered",
                      },
                    ].map((row, i) => (
                      <tr
                        key={i}
                        className="border-b border-slate-700/50 hover:bg-slate-700/30 transition"
                      >
                        <td className="py-4 font-mono text-slate-300">
                          {row.id}
                        </td>
                        <td className="py-4 font-medium">{row.name}</td>
                        <td className="py-4 flex items-center gap-2 text-slate-400">
                          {row.channel === "WhatsApp" ? (
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          ) : row.channel === "Messenger" ? (
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                          )}
                          {row.channel}
                        </td>
                        <td className="py-4 text-slate-300">{row.item}</td>
                        <td className="py-4 font-medium">{row.price}</td>
                        <td className="py-4">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium border ${
                              row.status === "Pending"
                                ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                                : row.status === "Shipped"
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                : "bg-green-500/10 text-green-400 border-green-500/20"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="py-4 text-blue-400 cursor-pointer hover:underline">
                          View
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge color="indigo">Deep Dive</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 text-slate-900">
              Built for Global Growth
            </h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Powerful features designed to handle scale, security, and complex
              customer interactions.
            </p>
          </div>

          <div className="space-y-24">
            {/* Feature 1 */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  Speaks Every Language
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Break down borders. ReplyMaster automatically detects the
                  customer's language and responds fluently in over 50+
                  languages, ensuring you never miss a sale due to a language
                  barrier.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-green-500" /> Real-time
                    Translation
                  </li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-green-500" /> Localized
                    Currency & Formatting
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 transform rotate-2 hover:rotate-0 transition duration-500">
                  <div className="space-y-4">
                    <div className="flex justify-start">
                      <div className="bg-slate-100 p-3 rounded-lg rounded-bl-none text-sm text-slate-600">
                        Hola, ¿tienen este zapato en talla 42? 🇪🇸
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-blue-600 text-white p-3 rounded-lg rounded-br-none text-sm">
                        ¡Sí! Tenemos el Urban Runner en talla 42. ✅
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-slate-100 p-3 rounded-lg rounded-bl-none text-sm text-slate-600">
                        こんにちは、いくらですか？ 🇯🇵
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-blue-600 text-white p-3 rounded-lg rounded-br-none text-sm">
                        価格は ¥18,000 です。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
                  <FileText className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  Train on Your Brand
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Upload your product manuals, PDFs, and FAQs. The AI learns
                  your specific brand voice and product details instantly,
                  providing accurate answers without hallucinations.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-green-500" /> One-click
                    PDF Upload
                  </li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-green-500" /> Custom
                    Tone & Personality
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-slate-900 p-8 rounded-2xl shadow-xl transform -rotate-2 hover:rotate-0 transition duration-500 border border-slate-700">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                      <FileText className="text-slate-400" />
                    </div>
                    <div>
                      <div className="text-white font-bold">
                        Product_Manual_v2.pdf
                      </div>
                      <div className="text-slate-400 text-xs">
                        Uploaded 2 mins ago • 4.2 MB
                      </div>
                    </div>
                    <div className="ml-auto text-green-400 text-sm font-bold">
                      Learned
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-slate-700 rounded w-3/4"></div>
                    <div className="h-2 bg-slate-700 rounded w-full"></div>
                    <div className="h-2 bg-slate-700 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-green-600">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  Enterprise Security
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Your customer data is sacred. We employ end-to-end encryption
                  and adhere to strict GDPR and CCPA compliance standards to
                  keep your business safe.
                </p>
                <button className="text-blue-600 font-bold hover:underline flex items-center gap-2">
                  Read our Security Whitepaper{" "}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="lg:w-1/2 flex justify-center">
                <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 w-full max-w-sm">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                      <Shield className="w-10 h-10 text-green-500" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-slate-900 mb-1">
                      100% Secure
                    </div>
                    <div className="text-sm text-slate-500">
                      AES-256 Encryption Active
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between text-xs text-slate-400 border-t pt-4">
                    <span>GDPR Compliant</span>
                    <span>SOC2 Certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-white" id="features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge color="green">Capabilities</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 text-slate-900">
              Everything You Need to Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center mb-4">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {feat.title}
                </h3>
                <p className="text-slate-600">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default OrderManagement;
