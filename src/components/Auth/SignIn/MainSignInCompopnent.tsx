//src/app/login/page.tsx

"use client";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Facebook, MessageCircle } from "lucide-react";
import {
  FaDiscord,
  FaFacebook,
  FaGoogle,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { FaTelegramPlane } from "react-icons/fa";
import TelegramPopupModal from "./TelegramPopupModal";
const MainSignInComponent: React.FC = () => {
  const router = useRouter();
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDev, setIsDev] = useState(false);
  useEffect(() => {
    // const isDevTemp = localStorage.getItem("isDev") || false;
    // if (isDevTemp === "true") {
    //   setIsDev(true);
    // }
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
        let scope = [
          "email",
          "pages_manage_metadata",
          "pages_read_engagement",
          "pages_manage_engagement",
          "pages_read_user_content",
          // "pages_manage_posts",
          "public_profile",
          "pages_show_list",
          "ads_management",
          "business_management",
          "pages_messaging",
          // "whatsapp_business_messaging",
          // "whatsapp_business_management",
          // "whatsapp_business_manage_events",
          "instagram_basic",
          "instagram_manage_comments",
          "instagram_manage_messages",
          "instagram_content_publish",
          // "instagram_business_basic",
          // "instagram_business_content_publish",
          // "instagram_business_manage_messages",
          // "instagram_business_manage_comments",
        ].join(",");
        // const isDev = localStorage.getItem("isDev");
        // if (isDev === "true") {
        //   scope = [
        //     "email",
        //     "pages_manage_metadata",
        //     "pages_read_engagement",
        //     "pages_manage_engagement",
        //     "pages_read_user_content",
        //     // "pages_manage_posts",
        //     "public_profile",
        //     "pages_show_list",
        //     "ads_management",
        //     "business_management",
        //     "pages_messaging",
        //     "whatsapp_business_messaging",
        //     "whatsapp_business_management",
        //     "instagram_basic",
        //     "instagram_manage_comments",
        //     "instagram_manage_messages",
        //     "instagram_content_publish",
        //     // "instagram_business_basic",
        //     // "instagram_business_content_publish",
        //     // "instagram_business_manage_messages",
        //     // "instagram_business_manage_comments",
        //   ].join(",");
        // }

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

  // whatsapp integration----------------------------------------------------

  // useEffect(() => {
  // 	// Inject FB SDK if not present
  // 	if (!document.querySelector('script[src*="connect.facebook.net"]')) {
  // 		const s = document.createElement("script");
  // 		s.src = "https://connect.facebook.net/en_US/sdk.js";
  // 		s.async = true;
  // 		s.defer = true;
  // 		s.crossOrigin = "anonymous";
  // 		document.body.appendChild(s);
  // 	}

  // 	// SDK init callback
  // 	window.fbAsyncInit = function () {
  // 		if (window.FB && !window.FB._initializedByYou) {
  // 			window.FB.init({
  // 				appId: process.env.NEXT_PUBLIC_FB_APP_ID,
  // 				autoLogAppEvents: true,
  // 				xfbml: false,
  // 				version: "v23.0",
  // 			});
  // 			window.FB._initializedByYou = true;
  // 		}
  // 	};

  // 	// Listen for WA_EMBEDDED_SIGNUP postMessages from Meta
  // 	const handler = (event) => {
  // 		if (!event.origin || !event.origin.endsWith("facebook.com")) return;
  // 		try {
  // 			const data = JSON.parse(event.data);
  // 			if (data?.type === "WA_EMBEDDED_SIGNUP") {
  // 				console.log("WA_EMBEDDED_SIGNUP event:", data);

  // 				// POST raw event to backend for debugging/storage (no owner yet)
  // 				fetch(
  // 					`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/embedded-signup-event`,
  // 					{
  // 						method: "POST",
  // 						headers: { "Content-Type": "application/json" },
  // 						body: JSON.stringify({ event: data }),
  // 					}
  // 				).catch((e) => console.error("embed event post error", e));
  // 			}
  // 		} catch (err) {
  // 			console.log("Non-JSON event.data:", event.data);
  // 		}
  // 	};

  // 	window.addEventListener("message", handler);
  // 	return () => window.removeEventListener("message", handler);
  // }, []);

  // const fbLoginCallback = (response) => {
  // 	if (response?.authResponse?.code) {
  // 		const code = response.authResponse.code;
  // 		console.log("OAuth Code:", code);

  // 		// Send the OAuth code to backend
  // 		fetch(
  // 			`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/exchange-code`,
  // 			{
  // 				method: "POST",
  // 				// credentials: "include",
  // 				headers: { "Content-Type": "application/json" },
  // 				body: JSON.stringify({ code }),
  // 			}
  // 		)
  // 			.then((res) => res.json())
  // 			.then((data) => {
  // 				console.log("Backend Response:", data);

  // 				if (data.success) {
  // 					// Redirect to dashboard
  // 					window.location.href = "/dashboard";
  // 				}
  // 			});
  // 	} else {
  // 		console.log("Login failed:", response);
  // 	}
  // };

  // const launchWhatsAppSignup = () => {
  // 	window.FB.login(fbLoginCallback, {
  // 		config_id: process.env.NEXT_PUBLIC_APP_WA_CONFIG_ID,
  // 		response_type: "code",
  // 		override_default_response_type: true,
  // 		extras: { setup: {} },
  // 	});
  // };

  // const launchSignup = () => {
  // 	// if (!window.FB) {
  // 	// 	alert("Facebook SDK not loaded yet — try again in a second.");
  // 	// 	return;
  // 	// }
  // 	// Clean launch: do not attach owner or prefill so Meta can decide whether user has existing number
  // 	window.FB.login(fbLoginCallback, {
  // 		config_id: process.env.NEXT_PUBLIC_APP_WA_CONFIG_ID,
  // 		response_type: "code",
  // 		override_default_response_type: true,
  // 		extras: {
  // 			setup: { business: {} }, // optional empty context to avoid forcing prefill
  // 			featureType: "",
  // 			sessionInfoVersion: "3",
  // 		},
  // 	});
  // };

  // Callback after signup/login
  // const fbLoginCallback = async (response) => {
  // 	if (!response?.authResponse?.code) {
  // 		console.log("Login error:", response);
  // 		return;
  // 	}

  // 	const code = response.authResponse.code;

  // 	// ⭐ VERY IMPORTANT: page & phone chosen in WhatsApp Signup
  // 	const selectedPage = response.authResponse.page || null;
  // 	const selectedPhone = response.authResponse?.phone || null;
  // 	const waData = response.authResponse || null;

  // 	// Send this to backend
  // 	const res = await fetch(
  // 		`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/exchange-code`,
  // 		{
  // 			method: "POST",
  // 			headers: { "Content-Type": "application/json" },
  // 			body: JSON.stringify({ code, waData }),
  // 		}
  // 	);

  // 	const data = await res.json();

  // 	if (data.success) {
  // 		window.location.href = "/dashboard";
  // 	}
  // };

  // const launchWhatsAppSignup = () => {
  // 	if (!window.FB) {
  // 		console.error("FB SDK not loaded yet");
  // 		return;
  // 	}

  // 	window.FB.login(fbLoginCallback, {
  // 		config_id: process.env.NEXT_PUBLIC_APP_WA_CONFIG_ID,
  // 		response_type: "code",
  // 		override_default_response_type: true,
  // 		extras: { setup: {} },
  // 		scope:
  // 			"email,pages_show_list,pages_read_engagement,pages_manage_metadata,whatsapp_business_management,whatsapp_business_messaging",
  // 		return_scopes: true,
  // 		auth_type: "rerequest",
  // 	});
  // };

  // Load FB SDK
  // Load FB SDK
  useEffect(() => {
    if (window.FB) return;

    const s = document.createElement("script");
    s.src = "https://connect.facebook.net/en_US/sdk.js";
    s.async = true;
    s.onload = () => {
      window.FB.init({
        appId: process.env.NEXT_PUBLIC_FB_APP_ID,
        version: "v23.0",
      });
    };
    document.body.appendChild(s);
  }, []);

  const handleLoginClick = () => {
    if (!window.FB) return alert("Facebook SDK not loaded!");

    window.FB.login(
      (response) => {
        (async () => {
          console.log("FB Response:", response);

          if (!response || response.status !== "connected") {
            return alert("Login failed!");
          }

          const code = response.authResponse?.code;
          if (!code) {
            return alert("No code returned from Facebook!");
          }

          // Send to backend
          const resp = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/exchange-code`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ code }),
            }
          );

          const data = await resp.json();
          console.log("Backend Exchange:", data);

          if (data.success) {
            alert("Login success. Complete WhatsApp embedded window.");
            router.push(`${process.env.NEXT_PUBLIC_FB_REDIRECT_URI}`);
          } else {
            alert("Error: " + data.error);
          }
        })();
      },
      {
        config_id: process.env.NEXT_PUBLIC_APP_WA_CONFIG_ID,
        response_type: "code",
        override_default_response_type: true,
        // redirect_uri: process.env.NEXT_PUBLIC_FB_REDIRECT_URI,
        scope: [
          "email",
          "public_profile",
          "pages_show_list",
          "pages_manage_metadata",
          "business_management",
          "whatsapp_business_management",
          "whatsapp_business_messaging",
        ].join(","),
      }
    );
  };

  const handleLoginClickv1 = () => {
    if (!window.FB) return alert("Facebook SDK not loaded");

    window.FB.login(
      (response) => {
        console.log("📌 FB Login Response:", response);
        handleFbResponse(response);
      },
      {
        config_id: process.env.NEXT_PUBLIC_APP_WA_CONFIG_ID,
        response_type: "code",
        override_default_response_type: true,

        // MUST ADD TO GET PAGE + WABA + NUMBER
        extras: {
          setup: {
            // this is required to return selected assets
            business: {
              request_business_info: true,
            },
            phone: {
              request_phone_number: true,
            },
            waba: {
              request_waba: true,
            },
            page: {
              request_page: true,
            },
          },
        },

        scope:
          "email,public_profile,pages_show_list,pages_read_engagement,pages_manage_metadata,whatsapp_business_management,whatsapp_business_messaging",
      }
    );
  };

  const handleFbResponse1 = async (response) => {
    if (response.status !== "connected") return;

    let result;

    if (response.code) {
      // New signup
      result = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/exchange-code`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: response.code, waData: response }),
        }
      ).then((r) => r.json());
    } else {
      // Login-only case (existing phone number)
      result = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            accessToken: response.authResponse.accessToken,
          }),
        }
      ).then((r) => r.json());
    }

    if (result.success)
      router.push(`${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`);
  };

  const handleFbResponse = async (response) => {
    if (response.status !== "connected") return;

    const code = response.authResponse?.code;
    const waData = response.authResponse?.granted_scopes?.setup_data;

    console.log("📌 response =", response);
    console.log("📌 Code =", code);
    console.log("📌 waData =", waData);

    const backendRes = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/whatsapp/exchange-code`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, waData }),
      }
    ).then((r) => r.json());

    console.log("📌 Backend Result:", backendRes);

    if (backendRes.success) {
      router.push(`${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`);
    }
  };

  const handleWhatsappLogin = async () => {
    const url = new URL(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/check-login-expire`
    );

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

      if (data.status === 200) {
        // console.log("data main sing in page go to dashboard direct", data);
        localStorage.setItem("replymasterai", "true");
        router.push("/dashboard");
      } else {
        const clientId = process.env.NEXT_PUBLIC_FB_APP_ID;
        const redirectUri = `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/dashboard`;
        let scope = [
          "business_management",
          "whatsapp_business_messaging",
          "whatsapp_business_management",
          "whatsapp_business_manage_events",
        ].join(",");

        window.location.href = `https://www.facebook.com/v23.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&auth_type=rerequest`;
      }
    } else {
      router.push("/auth/signin");
    }
  };

  // whatsapp integration----------------------------------------------------

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.5 }
    );

    const videoEl = videoRef.current;
    if (videoEl) observer.observe(videoEl);

    return () => {
      if (videoEl) observer.unobserve(videoEl);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      if (isInView) {
        video.muted = true;
        video.play().catch((e) => {
          console.warn("Autoplay failed", e);
        });
      } else {
        video.pause();
      }
    }
  }, [isInView]);

  const handleUnmute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      setIsMuted(true);
    }
  };

  const handleInstagramLogin = async () => {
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
        let scope = [
          "email",
          "pages_manage_metadata",
          "pages_read_engagement",
          "pages_manage_engagement",
          "pages_read_user_content",
          "public_profile",
          "pages_show_list",
          "ads_management",
          "business_management",
          "pages_messaging",
          "instagram_basic",
          "instagram_manage_comments",
          "instagram_manage_messages",
          "instagram_content_publish",
        ].join(",");
        // const isDev = localStorage.getItem("isDev");
        // if (isDev === "true") {
        //   scope = [
        //     "email",
        //     "pages_manage_metadata",
        //     "pages_read_engagement",
        //     "pages_manage_engagement",
        //     "pages_read_user_content",
        //     "public_profile",
        //     "pages_show_list",
        //     "ads_management",
        //     "business_management",
        //     "pages_messaging",
        //     "instagram_basic",
        //     "instagram_manage_comments",
        //     "instagram_manage_messages",
        //     "instagram_content_publish",
        //   ].join(",");
        // }

        window.location.href = `https://www.facebook.com/v23.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&auth_type=rerequest`;
      }
    } else {
      router.push("/auth/signin");
    }
  };
  // ---------------------Discord---------------
  const handleDiscordLogin = () => {
    const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID;

    const redirectUri = encodeURIComponent(
      `${process.env.NEXT_PUBLIC_FB_REDIRECT_URL}/discord`
    );

    const scope = "bot identify guilds";
    const permissions = "268945520";

    window.location.href =
      `https://discord.com/api/oauth2/authorize?client_id=${clientId}` +
      `&permissions=${permissions}` +
      `&redirect_uri=${redirectUri}` +
      `&response_type=code` +
      `&scope=${encodeURIComponent(scope)}`;
    localStorage.setItem("login", "discord");
    // localStorage.setItem("replymasterai", "true");
  };
  const [code, setCode] = useState<string | null>(null);
  // Read code from URL safely
  useEffect(() => {
    if (typeof window !== "undefined") {
      const query = new URLSearchParams(window.location.search);
      const c = query.get("code");
      setCode(c);
    }
  }, []);

  // Send code to backend
  useEffect(() => {
    if (!code) return;

    sendCodeToBackend(code);
  }, [code]);
  // useEffect(() => {
  //   console.log("Code 1111111111111111", code);

  //   if (code) {
  //     sendCodeToBackend(code);
  //   }
  // }, [code]);

  const sendCodeToBackend = async (code: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/discord/login-user`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ code }), // <-- send only code
        }
      );

      const data = await response.json();
      console.log("Discord Backend Response:", data);

      if (data.success) {
        router.push("/dashboard");
      } else {
        alert("Discord login failed");
      }
    } catch (error) {
      console.error("Discord login error:", error);
    }
  };

  // ---------------------end ------------------
  const [showTelegramModal, setShowTelegramModal] = useState(false);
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
        {/* --- Main Content --- */}
        <main className="flex-grow flex items-center justify-center p-4 lg:p-8 mb-10">
          <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-40 xl:gap-80 items-center">
            {/* --- Left Column: Information & Video --- */}
            <div className="order-1 lg:order-1 w-full lg:w-[500px] xl:w-[600px]">
              <div className="text-center lg:text-left">
                <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-3">
                  Connect Your Facebook Page
                </h1>
                <p className="text-base lg:text-lg text-gray-600 mb-2">
                  Get started in under 60 seconds.
                </p>
                <p className="text-sm text-gray-500 mb-8">
                  We use Facebook's official API to securely connect your page.
                </p>
              </div>

              <div className="w-full max-w-4xl mb-8">
                <div className="space-y-6 text-left text-gray-700">
                  <div className="flex items-start">
                    {/* CheckIcon Inlined */}
                    <div className="text-green-500 w-6 h-6 mr-3 flex-shrink-0">
                      <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-center">
                        <div className="w-2 h-3 border-b-2 border-r-2 border-current transform rotate-45 -translate-y-px"></div>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">What we need</p>
                      <p className="text-sm text-gray-600">
                        Access to your business pages to read and reply to
                        comments.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    {/* XIcon Inlined */}
                    <div className="text-red-500 w-6 h-6 mr-3 flex-shrink-0">
                      <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-center relative">
                        <div className="absolute w-3 h-[2px] bg-current transform rotate-45"></div>
                        <div className="absolute w-3 h-[2px] bg-current transform -rotate-45"></div>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">What we don't do</p>
                      <p className="text-sm text-gray-600">
                        We will never post on your personal timeline or access
                        your private information.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    {/* LockIcon Inlined */}
                    <div className="text-blue-500 w-8 h-8 mr-3 flex-shrink-0">
                      <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-end flex-col p-1 pb-1.5">
                        <div className="w-3 h-2 border-2 border-current rounded-t-full border-b-0 -mb-px"></div>
                        <div className="w-4 h-3 bg-current rounded-sm"></div>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Peace of mind</p>
                      <p className="text-sm text-gray-600">
                        You can revoke access to our app at any time directly
                        from your Facebook settings.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full max-w-4xl">
                <div className="relative aspect-video">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover rounded-xl [&:fullscreen]:object-contain"
                    playsInline
                    controls
                    muted={isMuted}
                    poster="https://placehold.co/640x360/cccccc/ffffff?text=Login+Video"
                  >
                    <source src="/fb_login.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  {isMuted && (
                    <button
                      onClick={handleUnmute}
                      className="absolute bottom-4 right-4 bg-yellow-500 text-white px-3 py-1.5 rounded-md shadow-lg hover:bg-yellow-600 transition-transform transform hover:scale-105 text-sm font-semibold"
                    >
                      Unmute
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* --- Right Column: Connection Buttons --- */}
            <div className="bg-white shadow-2xl rounded-2xl p-6 lg:p-10 order-2 lg:order-2 w-max-4xl lg:w-[420px]  ">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-6 text-center">
                Connecting With
              </h2>
              <div className=" sm:mx-[80px] md:mx-[70px] lg:mx-[0px] xl:mx-[10px]">
                <div className="space-y-8">
                  <button
                    onClick={handleFacebookLogin}
                    className=" ping-button flex-1 w-full  flex items-center justify-center py-3 px-4 rounded-lg shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-[#1877F2] text-white hover:bg-[#166FE5] focus:ring-[#1877F2]"
                  >
                    <FaFacebook size={20} className="mr-3" />
                    Facebook
                  </button>
                  {/* <button
										onClick={handleLoginClick}
										className="ping-button flex-1 w-full flex items-center justify-center py-3 px-4 rounded-lg shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-[#25D366] text-white hover:bg-[#1DA851] focus:ring-[#25D366]">
										<FaWhatsapp
											size={24}
											className="mr-2"
										/>{" "}
										WhatsApp
									</button> */}
                  <button
                    onClick={handleFacebookLogin}
                    className="ping-button flex-1 w-full flex items-center justify-center py-3 px-4 rounded-lg shadow-md text-white cursor- relative group bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]"
                  >
                    <FaInstagram size={22} className="mr-2" /> Instagram
                  </button>
                  <button
                    onClick={handleDiscordLogin}
                    className=" ping-button flex items-center justify-center gap-2 px-4 py-3 w-full bg-[#5865F2] text-white rounded-lg shadow-md hover:bg-[#4752C4] transition"
                  >
                    <FaDiscord size={26} />
                    Discord
                  </button>
                  <button
                    onClick={() => setShowTelegramModal(true)}
                    className="ping-button flex items-center justify-center gap-2 px-4 py-3 w-full bg-[#0088CC] text-white rounded-lg shadow-md hover:bg-[#006CA8] transition"
                  >
                    <FaTelegramPlane size={26} />
                    Telegram
                  </button>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">
                        More platforms coming soon
                      </span>
                    </div>
                  </div>
                  <div className=" grid grid-cols-2  lg:grid-cols-1  gap-4">
                    <button
                      disabled
                      className="flex-1 w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaWhatsapp size={22} className="mr-2" /> WhatsApp
                      {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700 ">
                        Coming Soon
                      </span> */}
                    </button>

                    <button
                      disabled
                      className="flex-1 w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaGoogle size={22} className="mr-2" />
                      <span className="mr-6">Google</span>
                      {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                    </button>
                    {/* <button
                      onClick={() => {
                        handleInstagramLogin();
                      }}
                      disabled={!isDev}
                      className="flex-1 w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaInstagram size={22} className="mr-2" /> Instagram
                      <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span>
                    </button> */}

                    <button
                      disabled
                      className="flex-1 w-full flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                    >
                      <FaYoutube size={22} className="mr-2" /> YouTube
                      {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        {/* Modal Component */}
        <TelegramPopupModal
          open={showTelegramModal}
          onClose={() => setShowTelegramModal(false)}
        />
      </div>
    </>
  );
};

export default MainSignInComponent;
