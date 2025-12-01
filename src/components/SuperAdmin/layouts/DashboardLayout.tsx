"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiInbox, FiLogOut, FiShoppingBag } from "react-icons/fi";
import {
  RiDashboardLine,
  RiUserSettingsLine,
  RiBuildingLine,
  RiComputerLine,
  RiSettings3Line,
  RiFileList3Line,
  RiShieldUserLine,
  RiMegaphoneLine,
  RiLogoutCircleRLine,
  RiMenuLine,
  RiCloseLine,
  RiBankCardLine,
  RiArticleLine,
  RiPhoneLine,
  RiGiftLine,
  RiPagesLine,
  RiFileListLine,
  RiMessage2Line,
  RiReplyLine,
  RiVipCrownFill,
} from "react-icons/ri";

interface DashboardLayoutProps {
  children?: React.ReactNode;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  activeSection,
  setActiveSection,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userName, setUserName] = useState(false);
  const [userEmail, setUserEmail] = useState(false);
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    // const devMode = localStorage.getItem("isDev") === "true";
    // setIsDev(devMode);

    const user_email = localStorage.getItem("user_email") || "";
    const user_name = localStorage.getItem("user_name") || "";
    if (user_name) {
      setUserName(user_name);
    }
    if (user_email) {
      setUserEmail(user_email);
    }
  }, []);
  const navItems = [
    {
      name: "Overview",
      section: "overview",
      icon: <RiDashboardLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Packages",
      section: "packages",
      icon: <RiBankCardLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "User Management",
      section: "users",
      icon: <RiUserSettingsLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Blog",
      section: "blog",
      icon: <RiArticleLine className="w-5 h-5 mr-3" />,
    },
    ,
    // {
    //   name: "System Monitoring",
    //   section: "monitoring",
    //   icon: <RiComputerLine className="w-5 h-5 mr-3" />,
    // },

    {
      name: "Contact Us",
      section: "contactus",
      icon: <RiPhoneLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Promotion",
      section: "promotion",
      icon: <RiGiftLine className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Audit Logs",
    //   section: "audit-logs",
    //   icon: <RiFileList3Line className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Security Center",
    //   section: "security",
    //   icon: <RiShieldUserLine className="w-5 h-5 mr-3" />,
    // },
    {
      name: "Pages",
      section: "pages",
      icon: <RiPagesLine className="w-5 h-5 mr-3" />,
    },
    {
      name: "Posts",
      section: "posts",
      icon: <RiFileListLine className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Comments",
    //   section: "comments",
    //   icon: <RiMessage2Line className="w-5 h-5 mr-3" />,
    // },

    // {
    //   name: "Announcements",
    //   section: "announcements",
    //   icon: <RiMegaphoneLine className="w-5 h-5 mr-3" />,
    // },
    {
      name: "Upgrade Plan",
      section: "upgrade_plan",
      icon: <RiVipCrownFill className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Inbox Automation",
    //   section: "inbox_automation",
    //   icon: <FiInbox className="w-5 h-5 mr-3" />,
    // },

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

    {
      name: "Order Management",
      section: "order-management",
      icon: <FiShoppingBag className="w-5 h-5 mr-3" />,
    },
  ];

  // const handleLogout = () => {
  //   window.location.href = "/auth/superadmin/signin";
  // };

  // const baseNavItems = [
  //   {
  //     name: "Overview",
  //     section: "dashboardOverview",
  //     icon: <RiDashboardLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Packages",
  //     section: "packages",
  //     icon: <RiBankCardLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "User Management",
  //     section: "users",
  //     icon: <RiUserSettingsLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Blog",
  //     section: "blog",
  //     icon: <RiArticleLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Contact Us",
  //     section: "contactus",
  //     icon: <RiPhoneLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Promotion",
  //     section: "promotion",
  //     icon: <RiGiftLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Pages",
  //     section: "pagesManagement",
  //     icon: <RiPagesLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Posts",
  //     section: "posts",
  //     icon: <RiFileListLine className="w-5 h-5 mr-3" />,
  //   },
  //   {
  //     name: "Upgrade Plan",
  //     section: "upgradeYourPlan",
  //     icon: <RiVipCrownFill className="w-5 h-5 mr-3" />,
  //   },
  // ];

  // const devNavItems = [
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
  // ];

  // const navItems = [
  //   ...baseNavItems,
  //   ...(isDev ? devNavItems : []), // Only include devNavItems in dev mode
  // ];
  const handleLogout = () => {
    setIsLoading(true);
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/super-admin/logout`,
      {
        method: "POST",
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
        localStorage.clear();
        window.location.replace("/auth/superadmin/signin");
      })
      .catch((error) => {
        // console.error("Error:", error);
        setIsLoading(false);
      });
  };

  const FullPageLoader = () => (
    <div className="fixed top-0 left-0 w-full h-1 bg-indigo-100 z-[9999]">
      <div className="relative w-full h-full overflow-hidden">
        <div className="loader-bar"></div>
      </div>
    </div>
  );
  return (
    <>
      {isLoading ? (
        <>
          <FullPageLoader />
        </>
      ) : (
        <></>
      )}
      <div className="h-screen bg-slate-100 font-sans text-gray-900 flex overflow-hidden">
        {/* Overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-200 p-5 flex flex-col transform transition-transform duration-300 ease-in-out
  flex-shrink-0 shadow-2xl rounded-r-xl overflow-y-auto ${
    isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
  } md:relative md:translate-x-0 md:z-0`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <RiUserSettingsLine className="w-8 h-8 text-sky-400 mr-3" />
              <div className="flex flex-col ">
                <span className="text-2xl font-bold"> {userName}</span>
                <span className="text-sm font-semibold border-b border-gray-700 pb-2">
                  {userEmail}
                </span>
              </div>
            </div>
            <button
              className="absolute top-2 right-2 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <RiCloseLine className="w-6 h-6 text-white" />
            </button>
          </div>

          <nav className="flex-grow space-y-2">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => {
                  setActiveSection(item.section);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition duration-150
              ${
                activeSection === item.section
                  ? "bg-sky-600 text-white shadow"
                  : "hover:bg-slate-700 hover:text-white text-slate-300"
              }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <button
              onClick={handleLogout}
              className="w-full py-3 px-4 font-semibold rounded-lg flex items-center justify-center transition bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:shadow-lg hover:scale-105 mt-[20px]"
            >
              <FiLogOut className="w-5 h-5 mr-2" />
              Logout
            </button>
            <div className="pt-4 border-t border-slate-700 text-sm text-slate-400">
              <p>&copy; 2025 Superadmin </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {/* Mobile Topbar */}
          <div className="md:hidden flex items-center justify-between mb-4">
            <span className="text-2xl font-bold">{userName}</span>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-gray-600 hover:text-sky-600"
            >
              <RiMenuLine className="w-6 h-6" />
            </button>
          </div>

          {children}
        </main>
      </div>
    </>
  );
};

export default DashboardLayout;
