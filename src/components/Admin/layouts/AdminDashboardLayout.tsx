import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import {
  FiHome,
  FiFileText,
  FiLogOut,
  FiX,
  FiMenu,
  FiUser,
  FiInbox,
  FiBell,
  FiMessageSquare,
  FiShoppingBag,
} from "react-icons/fi";
import {
  RiCustomerService2Line,
  RiMessengerLine,
  RiUserSettingsLine,
  RiVipCrownFill,
} from "react-icons/ri";
import {
  FaFacebook,
  FaInstagram,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa";
import { TfiInstagram } from "react-icons/tfi";
import { CiFacebook } from "react-icons/ci";
import { LiaFacebookMessenger } from "react-icons/lia";
import { LiaFacebook } from "react-icons/lia";

interface NavItem {
  name: string;
  section: string;
  icon: React.ReactNode;
  disabled?: boolean;
}

interface AdminDashboardLayoutProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  children: React.ReactNode;
  userName: string;
  userEmail: string;
  setUserName: (section: string) => void;
  setUserEmail: (section: string) => void;
}

const AdminDashboardLayout: React.FC<AdminDashboardLayoutProps> = ({
  activeSection,
  setActiveSection,
  children,
  userName,
  userEmail,
  setUserName,
  setUserEmail,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    // const devMode = localStorage.getItem("isDev") === "true";
    // setIsDev(devMode);

    const email = localStorage.getItem("email") || "";
    const name = localStorage.getItem("name") || "";
    if (!userName) {
      setUserName(name);
    }
    if (!userEmail) {
      setUserEmail(email);
    }
  }, []);
  // const navItems: NavItem[] = [
  //   {
  //     name: "Dashboard",
  //     section: "dashboardOverview",
  //     icon: <FiHome className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Pages",
  //     section: "pagesManagement",
  //     icon: <FiFileText className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Account Settings",
  //     section: "account-management",
  //     icon: <FiUser className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Inbox Automation",
  //     section: "inbox_automation",
  //     icon: <FiInbox className="w-5 h-5 mr-3" />,
  //   },

  //   {
  //     name: "Whatsapp Automation",
  //     section: "whatsapp_automation",
  //     icon: <FaWhatsapp className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Instagram Post Automation",
  //     section: "instagram_post_automation",
  //     icon: <FaInstagram className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Instagram Inbox Automation",
  //     section: "instagram_inbox_automation",
  //     icon: <FaInstagram className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Help & Support",
  //     section: "help",
  //     icon: <RiCustomerService2Line className="w-5 h-5 mr-3" />,
  //   },

  //   // {
  //   //   name: "Upgrade your plan",
  //   //   section: "upgradeYourPlan",
  //   //   icon: <FiMessageSquare className="w-5 h-5 mr-3" />,
  //   // },
  //   // {
  //   //   name: "Negative Comment Detection (Coming Soon)",
  //   //   section: "negativeCommentDetection",
  //   //   icon: <FiAlertTriangle className="w-5 h-5 mr-3" />,
  //   // },
  //   // {
  //   //   name: "Inbox Automation (Coming Soon)",
  //   //   section: "inboxAutomation",
  //   //   icon: <FiMessageSquare className="w-5 h-5 mr-3" />,
  //   // },
  //   // {
  //   //   name: "AI Settings (Coming Soon)",
  //   //   section: "aiSettings",
  //   //   icon: <FiSettings className="w-5 h-5 mr-3" />,
  //   // },
  //   // {
  //   //   name: "Activity Logs (Coming Soon)",
  //   //   section: "activityLogs",
  //   //   icon: <FiActivity className="w-5 h-5 mr-3" />,
  //   // },
  //   // {
  //   //   name: "Analytics (Coming Soon)",
  //   //   section: "analyticsComingSoon",
  //   //   icon: <FiPieChart className="w-5 h-5 mr-3" />,
  //   // },
  // ];
  const baseNavItems = [
    {
      name: "Dashboard",
      section: "dashboardOverview",
      icon: <FiHome className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Pages",
    //   section: "pagesManagement",
    //   icon: <FiFileText className="w-5 h-5 mr-3" />,
    // },

    // {
    //   name: "Inbox Automation",
    //   section: "inbox_automation",
    //   icon: <FiInbox className="w-5 h-5 mr-3" />,
    // },

    {
      name: "Facebook",
      section: "facebook",
      type: "group",
      icon: <LiaFacebook className="w-[26px] h-[26px] mr-3" />, // Group Icon
      subItems: [
        {
          name: "Post Automation",
          section: "pagesManagement",
          icon: <CiFacebook className="w-5 h-5 mr-2" />, // Subitem Icon
        },
        {
          name: "Inbox Automation",
          section: "inbox_automation",
          icon: <LiaFacebookMessenger className="w-[22px] h-[22px] mr-2" />, // Subitem Icon
        },
      ],
    },
    // {
    //   name: "Instagram Post Automation",
    //   section: "instagram_post_automation",
    //   icon: <FaInstagram className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Instagram Inbox Automation",
    //   section: "instagram_inbox_automation",
    //   icon: <FaInstagram className="w-5 h-5 mr-3" />,
    // },
    {
      name: "Whatsapp Automation",
      section: "whatsapp_automation",
      icon: <FaWhatsapp className="w-5 h-5 mr-3" />,
    },
    {
      name: "Instagram",
      section: "instagram",
      type: "group",
      icon: <FaInstagram className="w-5 h-5 mr-3" />, // Group Icon
      subItems: [
        {
          name: "Post Automation",
          section: "instagram_post_automation",
          icon: <TfiInstagram className="w-4 h-4 mr-2 text-white" />, // Subitem Icon
        },
        {
          name: "Inbox Automation",
          section: "instagram_inbox_automation",
          icon: <RiMessengerLine className="w-[22px] h-[22px] mr-2" />, // Subitem Icon
        },
      ],
    },
    {
      name: "Telegram Automation",
      section: "telegram_inbox_automation",
      icon: <FaTelegram className="w-5 h-5 mr-3" />,
    },
    {
      name: "Order Management",
      section: "order-management",
      icon: <FiShoppingBag className="w-5 h-5 mr-3" />,
    },
    {
      name: "Account Settings",
      section: "account-management",
      icon: <FiUser className="w-5 h-5 mr-3" />,
    },
    {
      name: "Upgrade Plan",
      section: "upgrade_plan",
      icon: <RiVipCrownFill className="w-5 h-5 mr-3" />,
    },

    {
      name: "Help & Support",
      section: "help",
      icon: <RiCustomerService2Line className="w-5 h-5 mr-3" />,
    },
  ];

  const devNavItems = [
    {
      name: "Inbox Automation",
      section: "inbox_automation",
      icon: <FiInbox className="w-5 h-5 mr-3" />,
    },
    {
      name: "Whatsapp Automation",
      section: "whatsapp_automation",
      icon: <FaWhatsapp className="w-5 h-5 mr-3" />,
    },
    {
      name: "Instagram Post Automation",
      section: "instagram_post_automation",
      icon: <FaInstagram className="w-5 h-5 mr-3" />,
    },
    {
      name: "Instagram Inbox Automation",
      section: "instagram_inbox_automation",
      icon: <FaInstagram className="w-5 h-5 mr-3" />,
    },
  ];

  // const navItems = [
  //   ...baseNavItems,
  //   ...(isDev ? devNavItems : []), // Only include devNavItems in dev mode
  // ];

  const navItems = [...baseNavItems];
  const handleLogout = () => {
    setIsLoading(true);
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
          setIsLoading(false);
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setIsLoading(false);
        localStorage.clear();
        window.location.replace("/");
      })
      .catch((error) => {
        // console.error("Error:", error);
        setIsLoading(false);
      });
  };

  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Admin",
      text: "Welcome to the dashboard!",
      timestamp: Date.now(),
      read: false,
    },
  ]);
  const markNotificationAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markMessageAsRead = (id: number) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
  };

  const notifRef = useRef(null);
  const msgRef = useRef(null);
  useEffect(() => {
    getNotifications();
    const handleClickOutside = (event) => {
      if (
        notifRef.current &&
        !notifRef.current.contains(event.target) &&
        msgRef.current &&
        !msgRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
        setShowMessages(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const FullPageLoader = () => (
    <div className="fixed top-0 left-0 w-full h-1 bg-indigo-100 z-[9999]">
      <div className="relative w-full h-full overflow-hidden">
        <div className="loader-bar"></div>
      </div>
    </div>
  );
  const [openGroups, setOpenGroups] = useState({});
  const toggleGroup = (section) => {
    setOpenGroups((prev) => ({ ...prev, [section]: !prev[section] }));
  };
  const getNotifications = () => {
    setIsLoading(true);
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/notification/get-order-notifications`,
      {
        method: "GET",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify({ email: email }), // body must be a JSON string
      }
    )
      .then((response) => {
        if (!response.ok) {
          setIsLoading(false);
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setIsLoading(false);
        console.log("Notifications Data:", data);
        setNotifications(data.notifications || []);
      })
      .catch((error) => {
        // console.error("Error:", error);
        setIsLoading(false);
      });
  };
  return (
    <>
      {isLoading ? (
        <>
          <FullPageLoader />
        </>
      ) : (
        <></>
      )}
      <Head>
        <title>AI Dashboard</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* This is the main layout container where the changes were applied */}
      <div className="h-screen bg-gray-100 text-gray-900 flex overflow-hidden">
        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 z-30 w-[278px] sm:w-72 h-full bg-gray-900 text-white flex flex-col p-4 shadow-lg transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } overflow-y-auto`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <RiUserSettingsLine className="w-8 h-8 text-indigo-400 mr-3" />
              <div className="flex flex-col  ">
                <span className="text-2xl font-bold  truncate max-w-60 ">
                  {userName ? userName : ""}
                </span>
                <span className="text-sm font-semibold truncate max-w-[240px] text-center border-b border-gray-700 pb-2">
                  {userEmail}
                </span>
              </div>
            </div>
            {isMobileMenuOpen && (
              <button
                className="absolute top-2 right-2 text-gray-300 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FiX className="w-6 h-6" />
              </button>
            )}
          </div>
          <nav className="flex-grow">
            <ul>
              {navItems.map((item) => (
                <li key={item.section} className="mb-2">
                  {item.type === "group" ? (
                    <>
                      <button
                        onClick={() => toggleGroup(item.section)}
                        className={`w-full text-left py-3 px-4 rounded-lg flex items-center justify-between transition duration-200
                        ${
                          activeSection === item.section
                            ? "bg-indigo-700 text-white shadow-md"
                            : "text-gray-300 hover:bg-gray-800 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center">
                          {item.icon}
                          {item.name}
                        </div>
                        <span className="ml-2">
                          {openGroups[item.section] ? "\u25BC" : "\u25BA"}
                        </span>
                      </button>
                      {openGroups[item.section] && (
                        <ul className="ml-6 mt-2 space-y-1">
                          {item.subItems.map((sub) => (
                            <li key={sub.section}>
                              <button
                                onClick={() => {
                                  setActiveSection(sub.section);
                                  setIsMobileMenuOpen(false);
                                }}
                                className={`w-full text-left py-2 px-4 rounded-lg flex items-center transition duration-200
                                ${
                                  activeSection === sub.section
                                    ? "bg-indigo-600 text-white"
                                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                                }`}
                              >
                                {sub.icon}
                                {sub.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveSection(item.section);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition duration-200
                    ${
                      activeSection === item.section
                        ? "bg-indigo-700 text-white shadow-md"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }`}
                    >
                      {item.icon}
                      {item.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <button
            onClick={handleLogout}
            className="mt-4 w-full py-3 px-4 rounded-lg flex items-center justify-center bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:shadow-lg hover:scale-105 transition"
          >
            <FiLogOut className="w-5 h-5 mr-3" />
            Logout
          </button>

          <div className="mt-6 text-sm text-gray-400 border-t border-gray-700 pt-4">
            <p>&copy; Reply Master AI 1.0</p>
            {/* <p>Version 1.0</p> */}
            {/* {new Date().getFullYear()} */}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile Header */}
          <div className="md:hidden p-3 sm:p-4 bg-white shadow flex items-center justify-between">
            <span className="text-xl font-bold text-indigo-600">
              Reply Master AI
            </span>
            <div className="flex items-center space-x-4 relative">
              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowMessages(false);
                  }}
                  className="p-2 rounded-full hover:bg-gray-200 transition relative"
                >
                  <FiBell className="w-6 h-6 text-gray-700" />
                  {notifications.filter((n) => !n.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 px-2 py-0.5 text-xs font-bold text-white bg-red-600 rounded-full">
                      {notifications.filter((n) => !n.read).length}
                    </span>
                  )}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-10">
                    <div className="p-4 border-b font-semibold text-gray-800">
                      Notifications
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length ? (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-3 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 ${
                              notif.read ? "bg-white" : "bg-blue-50"
                            }`}
                            onClick={() => markNotificationAsRead(notif.id)}
                          >
                            <p className="text-sm">{notif.text}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(notif.timestamp).toLocaleString()}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="p-4 text-center text-sm text-gray-500">
                          No new notifications.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              {/* Messages */}
              {/* <div className="relative" ref={msgRef}>
                <button
                  onClick={() => {
                    setShowMessages(!showMessages);
                    setShowNotifications(false);
                  }}
                  className="p-2 rounded-full hover:bg-gray-200 transition relative">
                  <FiMessageSquare className="w-6 h-6 text-gray-700" />
                  {messages.filter((m) => !m.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 px-2 py-0.5 text-xs font-bold text-white bg-red-600 rounded-full">
                      {messages.filter((m) => !m.read).length}
                    </span>
                  )}
                </button>
                {showMessages && (
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-10">
                    <div className="p-4 border-b font-semibold text-gray-800">
                      Messages
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {messages.length ? (
                        messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`p-3 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 ${
                              msg.read ? "bg-white" : "bg-blue-50"
                            }`}
                            onClick={() => markMessageAsRead(msg.id)}>
                            <p className="text-sm font-semibold">
                              {msg.sender}
                            </p>
                            <p className="text-sm text-gray-800">{msg.text}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(msg.timestamp).toLocaleString()}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="p-4 text-center text-sm text-gray-500">
                          No new messages.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div> */}
              <button
                className="text-gray-600 hover:text-indigo-600"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <FiMenu className="w-6 h-6" />
              </button>
            </div>
          </div>
          {/* Top Navbar */}
          <div className="hidden md:flex justify-between items-center bg-white px-6 py-4 border-b shadow-sm">
            <h1 className="text-xl font-semibold text-gray-800">
              Welcome to your Dashboard!
            </h1>
            <div className="flex items-center space-x-4 relative">
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowMessages(false);
                  }}
                  className="p-2 rounded-full hover:bg-gray-200 transition relative"
                >
                  <FiBell className="w-6 h-6 text-gray-700" />
                  {notifications.filter((n) => !n.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 px-2 py-0.5 text-xs font-bold text-white bg-red-600 rounded-full">
                      {notifications.filter((n) => !n.read).length}
                    </span>
                  )}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-10">
                    <div className="p-4 border-b font-semibold text-gray-800">
                      Notifications
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length ? (
                        notifications.map((notif) => (
                          <div
                            key={notif._id}
                            className={`p-3 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 ${
                              notif.isRead ? "bg-white" : "bg-blue-50"
                            }`}
                            onClick={() => markNotificationAsRead(notif._id)}
                          >
                            <p className="text-sm">{notif.message}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(notif.updatedAt).toLocaleString()}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="p-4 text-center text-sm text-gray-500">
                          No new notifications.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* <div className="relative" ref={msgRef}>
                <button
                  onClick={() => {
                    setShowMessages(!showMessages);
                    setShowNotifications(false);
                  }}
                  className="p-2 rounded-full hover:bg-gray-200 transition relative">
                  <FiMessageSquare className="w-6 h-6 text-gray-700" />
                  {messages.filter((m) => !m.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 px-2 py-0.5 text-xs font-bold text-white bg-red-600 rounded-full">
                      {messages.filter((m) => !m.read).length}
                    </span>
                  )}
                </button>
                {showMessages && (
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-10">
                    <div className="p-4 border-b font-semibold text-gray-800">
                      Messages
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {messages.length ? (
                        messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`p-3 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 ${
                              msg.read ? "bg-white" : "bg-blue-50"
                            }`}
                            onClick={() => markMessageAsRead(msg.id)}>
                            <p className="text-sm font-semibold">
                              {msg.sender}
                            </p>
                            <p className="text-sm text-gray-800">{msg.text}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(msg.timestamp).toLocaleString()}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="p-4 text-center text-sm text-gray-500">
                          No new messages.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div> */}
            </div>
          </div>

          {/* Main Content */}
          <main className="flex-1 p-3 sm:p-4 md:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminDashboardLayout;
//  <div className="flex-1 flex flex-col min-w-0">
//           Mobile Header
//           <div className="md:hidden p-3 sm:p-4 bg-white shadow flex items-center justify-between">
//             <div className="flex items-center">
//               <span className="text-xl font-bold text-indigo-600">
//                 {userName}
//                 Reply Master AI
//               </span>
//               <span className="text-lg font-semibold ml-2">{userEmail}</span>
//             </div>
//             <button
//               className="text-gray-600 hover:text-indigo-600"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//             >
//               <FiMenu className="w-6 h-6" />
//             </button>
//           </div>

//           <main className="flex-1 p-3 sm:p-4 md:p-8 overflow-y-auto">
//             {children}
//           </main>
//         </div>
