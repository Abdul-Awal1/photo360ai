import React, { useEffect, useState } from "react";
import Head from "next/head";
import {
  FiHome,
  FiFileText,
  FiMessageSquare,
  FiAlertTriangle,
  FiSettings,
  FiActivity,
  FiPieChart,
  FiLogOut,
  FiX,
  FiMenu,
} from "react-icons/fi";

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

  const navItems: NavItem[] = [
    {
      name: "Dashboard",
      section: "dashboardOverview",
      icon: <FiHome className="w-5 h-5 mr-3" />,
    },
    {
      name: "Pages",
      section: "pagesManagement",
      icon: <FiFileText className="w-5 h-5 mr-3" />,
    },
    // {
    //   name: "Comment Management",
    //   section: "commentManagement",
    //   icon: <FiMessageSquare className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Negative Comment Detection (Coming Soon)",
    //   section: "negativeCommentDetection",
    //   icon: <FiAlertTriangle className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Inbox Automation (Coming Soon)",
    //   section: "inboxAutomation",
    //   icon: <FiMessageSquare className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "AI Settings (Coming Soon)",
    //   section: "aiSettings",
    //   icon: <FiSettings className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Activity Logs (Coming Soon)",
    //   section: "activityLogs",
    //   icon: <FiActivity className="w-5 h-5 mr-3" />,
    // },
    // {
    //   name: "Analytics (Coming Soon)",
    //   section: "analyticsComingSoon",
    //   icon: <FiPieChart className="w-5 h-5 mr-3" />,
    // },
  ];

  const handleLogout = () => {
    localStorage.clear();
    window.location.replace("/");
  };
  useEffect(() => {
    const fb_user_email = localStorage.getItem("fb_user_email") || "";
    const fb_user_name = localStorage.getItem("fb_user_name") || "";
    if (!userName) {
      setUserName(fb_user_name);
    }
    if (!userEmail) {
      setUserEmail(fb_user_email);
    }
  }, []);

  return (
    <>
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
          <div className="flex items-center justify-center mb-4">
            <div className="flex flex-col justify-center items-center border-b border-gray-700 pb-2">
              <span className="text-2xl font-bold text-indigo-400 truncate max-w-60 text-center">
                {userName}
              </span>
              <span className="text-sm font-semibold truncate max-w-[240px] text-center">
                {userEmail}
              </span>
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
                  <button
                    onClick={() => {
                      if (!item.disabled) {
                        setActiveSection(item.section);
                        setIsMobileMenuOpen(false);
                      }
                    }}
                    className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition duration-200
                    ${
                      activeSection === item.section
                        ? "bg-indigo-700 text-white shadow-md"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }
                    ${item.disabled ? "opacity-50 cursor-not-allowed" : ""}`}
                    disabled={item.disabled}
                  >
                    {item.icon}
                    {item.name}
                  </button>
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
            <div className="flex items-center">
              <span className="text-xl font-bold text-indigo-600">
                {/* {userName} */}
                Reply Master AI
              </span>
              {/* <span className="text-lg font-semibold ml-2">{userEmail}</span> */}
            </div>
            <button
              className="text-gray-600 hover:text-indigo-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <FiMenu className="w-6 h-6" />
            </button>
          </div>

          <main className="flex-1 p-3 sm:p-4 md:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminDashboardLayout;
