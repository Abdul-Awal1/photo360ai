"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";
import staticPath from "@/utils/staticPath";
import DashboardOverview from "@/components/Admin/sections/DashboardOverview";
import AdminDashboardLayout from "@/components/Admin/layouts/AdminDashboardLayout";
import PagesManagement from "@/components/Admin/sections/PagesManagement";
import CommentManagement from "@/components/Admin/sections/CommentManagement";
import NegativeCommentDetection from "../Admin/sections/NegativeCommentDetection";
import AISettings from "../Admin/sections/AISettings";
import ActivityLogs from "../Admin/sections/ActivityLogs";
import AnalyticsComingSoon from "../Admin/sections/AnalyticsComingSoon";
import PricingSection from "../Admin/sections/PricingSection";
import AccountManagement from "../Admin/sections/AccountManagement";
import HelpAndSupport from "../Admin/sections/HelpAndSupport";
import InboxAutomation from "../Messenger/InboxAutomation";
import WhatsappAutomation from "../Whatsapp/WhatsAppAutomation";
import InstagramPostAutomation from "../Instagram/InstagramPostAutomation";
import InstagramInboxAutomation from "../Instagram/InstagramInboxAutomation";
import UpgradePlan from "../SuperAdmin/sections/UpgradePlan";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FullPageLoader from "./Loader/FullPageLoader";
import TelegramInboxAutomation from "../Telegram/TelegramInboxAutomation";
import OrderManagementComponent from "../OrderManagement/OrderManagementComponent";
const DashboardMain: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [token, settoken] = useState("");
  const [activeSection, setActiveSection] = useState("pagesManagement"); // Default to 'overview'
  const [isPageSubscribed, setIsPageSubscribed] = useState(false); // Default to 'overview'
  const [pages, setPages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoading2, setIsLoading2] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [loginExpired, setLoginExpired] = useState(false);
  // const isDev =
  //   typeof window !== "undefined" && localStorage.getItem("isDev") === "true";
  useEffect(() => {
    const tokentest = localStorage.getItem("fb_user_token");
    if (tokentest) {
      settoken(tokentest);
    }
    const section = searchParams.get("section");
    if (section === "upgrade_plan") {
      setActiveSection("upgrade_plan");
    }
    const replymasteraifb = localStorage.getItem("replymasteraifb") || "";
    const replymasteraiwa = localStorage.getItem("replymasteraiwa") || "";
    const replymasteraiins = localStorage.getItem("replymasteraiins") || "";
    const replymasteraidis = localStorage.getItem("replymasteraidis") || "";
    const replymasteraitel = localStorage.getItem("replymasteraitel") || "";
    console.log("replymasteraitel", replymasteraitel);

    if (replymasteraifb === "true") {
      handleFBLoginWithToken();
    } else if (replymasteraiwa === "true") {
      handleFBLoginWithToken();
    } else if (replymasteraiins === "true") {
      handleFBLoginWithToken();
    } else if (replymasteraidis === "true") {
      handleFBLoginWithToken();
    } else if (replymasteraitel === "true") {
      setIsLoading(false);
      setActiveSection("telegram_inbox_automation");
    } else {
      const code = searchParams.get("code");
      if (code) {
        const replymasteraifbcode =
          localStorage.getItem("replymasteraifbcode") || "";
        if (replymasteraifbcode === "true") {
          handleFBLogin(code);
        }
      } else {
        router.push("/choose-platform");
      }
    }
  }, []);

  useEffect(() => {
    if (isPageSubscribed) {
      handleFBLoginWithToken();
      setIsPageSubscribed(false);
    }
  }, [isPageSubscribed]);
  // useEffect(() => {
  //   const exchangeCodeForToken = async () => {
  //     const code = searchParams.get("code");

  //     if (code) {
  //       console.log("code--", code);
  //       // const res = await axios.get(
  //       //   `http://localhost:6000/api/v1/facebook/exchange-token?code=${code}`
  //       // );
  //       // const { access_token } = res.data;

  //       // localStorage.setItem("fb_user_token", access_token);
  //       // router.push("/facebook-pages");
  //       try {
  //         const tokenRes = await axios.get(
  //           `https://graph.facebook.com/v22.0/oauth/access_token`,
  //           {
  //             params: {
  //               client_id: 1446178920087640,
  //               client_secret: "d7d5476f000c6882d5cef02fc9b6f4d1",
  //               redirect_uri: staticPath.dashboard,
  //               code,
  //             },
  //           }
  //         );
  //         console.log("tokenRes---", tokenRes);
  //         const { access_token } = tokenRes.data;
  //         console.log("access_token---", access_token);
  //         localStorage.setItem("fb_user_token", access_token);
  //         //router.push(staticPath.test);
  //       } catch (err) {
  //         console.error("Token exchange failed", err);
  //       }
  //     }
  //   };

  //   exchangeCodeForToken();
  // }, [searchParams, router]);

  // useEffect(() => {
  //   // console.log("router", router);
  //   const fb_user_code = localStorage.getItem("fb_user_code");
  //   console.log("first time--++", fb_user_code);
  //   if (!fb_user_code) {
  //     // console.log("first time--", fb_user_code);
  //     handleFBLogin();
  //   } else {
  //     // console.log("2nd time--", fb_user_code);
  //     handleFBLoginWithToken();
  //   }
  //   //  handleFBLoginWithToken();
  // }, [searchParams, router]);

  useEffect(() => {
    // checkUserLoginExpire();
  }, [searchParams, router]);

  const checkUserLoginExpire = async () => {
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/check-login-expire`
    );

    // url.searchParams.append("createdBy", email);

    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // correct placement

        // No body in GET requests
      });

      if (!response.ok) {
        // setIsLoading(false);
        setLoginExpired(true);
        // handleFBLogin();
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // console.log("postId", data?.data);
      if (data.status === 200) {
        handleFBLoginWithToken();
        setLoginExpired(false);
      } else {
        // handleFBLogin();
        setLoginExpired(true);
      }
    } catch (error) {
      // handleFBLogin();
      setLoginExpired(true);
      // console.error("Error fetching post lists by pageId:", error);
    }
  };

  const handleFBLogin = async (code) => {
    setIsLoading(true);

    // Get list of pages
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/fb/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
        credentials: "include", // Correct way to send cookies/credentials
      }
    );
    // console.log("Calling Env ",process.env.NEXT_PUBLIC_BACKEND_SERVER)

    const data = await res.json();
    if (data.success) {
      // console.log("pages---", data?.userData?.email);
      // localStorage.setItem("fb_user_code", code);
      if (data.userData?.name) {
        localStorage.setItem("name", data.userData?.name);
      }
      const email = localStorage.getItem("email") || "";
      const name = localStorage.getItem("name") || data.userData?.name;
      localStorage.setItem("replymasteraifb", "true");
      setUserName(name);
      setUserEmail(email);
      setPages(data.pages); // Store pages to let user choose
      setIsLoading(false);
    } else {
      if (data.status === 407) {
        toast.error(
          data.message ||
            "This email is already registered with another facebook account."
        );
        router.push("/choose-platform");
      } else {
        localStorage.clear();
        router.push("/auth/signin");
      }
      // alert("Failed to fetch pages.");
      setIsLoading(false);
    }
  };
  useEffect(() => {
    // console.log("Calling Env ", process.env.NEXT_PUBLIC_BACKEND_SERVER);
  }, []);
  const handleFBLoginWithToken = async () => {
    setIsLoading(true);
    // const email = localStorage.getItem("email");
    // const email = "biswasalisha44@gmail.com";

    // try {
    //   const res = await axios.get(
    //     "https://da6d-182-163-114-225.ngrok-free.app/api/v1/fb/login",
    //     {
    //       withCredentials: true, // enables sending cookies with cross-origin requests
    //     }
    //   );

    //   const data = res.data;
    //   if (data.success) {
    //     console.log("pages with token---", data);
    //     // localStorage.setItem("fb_user_code", code);
    //     // setPages(data.pages); // Store pages to let user choose
    //   } else {
    //     alert("Failed to fetch pages with token.");
    //   }
    // } catch (error) {
    //   console.error("Error fetching pages:", error);
    //   alert("Something went wrong while connecting to the server.");
    // }

    fetch(`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/fb/pages`, {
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
          setIsLoading2(false);
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          // console.log("reload", data);
          setPages(data.pages); // Store pages to let user choose
          setIsLoading(false);
          setIsLoading2(false);
        }
      })
      .catch((error) => {
        // console.error("Error:", error);
        setIsLoading(false);
        setIsLoading2(false);
      });
  };
  useEffect(() => {
    // const email = localStorage.getItem("email");
    if (isLoading2) {
      handleFBLoginWithToken();
    }
  }, [isLoading2]);

  const renderContent = () => {
    switch (activeSection) {
      case "dashboardOverview":
        return <DashboardOverview />;
      case "pagesManagement":
        return (
          <PagesManagement
            setIsPageSubscribed={setIsPageSubscribed}
            pages={pages}
            isLoading={isLoading}
            handleFBLoginWithToken={handleFBLoginWithToken}
            setIsLoading2={setIsLoading2}
          />
        );
      case "account-management":
        return <AccountManagement />;
      case "help":
        return <HelpAndSupport />;
      case "upgradeYourPlan":
        return <PricingSection />;
      case "negativeCommentDetection":
        return <NegativeCommentDetection />;
      case "aiSettings":
        return <AISettings />;
      case "activityLogs":
        return <ActivityLogs />;
      case "analyticsComingSoon":
        return <AnalyticsComingSoon />;
      case "inbox_automation":
        return <InboxAutomation pages={pages} />;
      case "whatsapp_automation":
        return <WhatsappAutomation />;
      case "instagram_post_automation":
        return <InstagramPostAutomation />;
      case "instagram_inbox_automation":
        return <InstagramInboxAutomation />;
      case "telegram_inbox_automation":
        return <TelegramInboxAutomation />;
      case "order-management":
        return <OrderManagementComponent />;
      case "upgrade_plan":
        return <UpgradePlan />;

      default:
        return <DashboardOverview />; // Fallback
    }
  };
  return (
    //  Pass activeSection and setActiveSection as props to DashboardLayout
    // And render the current section content as children
    <>
      {isLoading ? (
        <>
          <FullPageLoader />
        </>
      ) : (
        <>
          {" "}
          <AdminDashboardLayout
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            userName={userName}
            userEmail={userEmail}
            setUserName={setUserName}
            setUserEmail={setUserEmail}
          >
            {activeSection === "pagesManagement" && (
              <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 px-4 py-3 rounded-lg relative mb-6 text-center shadow">
                <span>If you don't see your page here then, </span>
                <button
                  onClick={() => setActiveSection("help")}
                  className="font-bold underline hover:text-blue-900 transition-colors"
                >
                  click here for help.
                </button>
              </div>
            )}
            {renderContent()}
          </AdminDashboardLayout>
        </>
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
};

export default DashboardMain;
