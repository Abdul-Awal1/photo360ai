"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import constants from "@/utils/constants";
import { useRouter } from "next/navigation";
import staticPath from "@/utils/staticPath";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube as TiktokIcon,
  MessageCircle as WhatsAppIcon,
  Send as TelegramIcon,
  Bot,
} from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";

// import staticPath from "@/utils/staticPath";

const PasswordChecklist = dynamic(() => import("react-password-checklist"), {
  ssr: false,
});
const MainSignUpCompopnent: React.FC = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isPasswordHide, setIsPasswordHide] = useState(true);
  const [password, setPassword] = useState("");
  const [isTermsAndCondition, setIsTermsAndCondition] = useState(false);
  const [errorFirstName, setErrorFirstName] = useState("");
  const [errorLastName, setErrorLastName] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [errorCondition, setErrorCondition] = useState("");
  // const [isFirstNameEmpty, setIsFirstNameEmpty] = useState(false);
  // const [isLastNameEmpty, setIsLastNameEmpty] = useState(false);
  // const [isEmailEmpty, setIsEmailEmpty] = useState(false);
  // const [isPasswordEmpty, setIsPasswordEmpty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChannelSelection = (channel: string) => {
    console.log(`Selected channel: ${channel}`);
    if (channel === "Facebook Messenger") {
      const clientId = 1446178920087640;
      console.log("clientId", clientId);

      const redirectUri = staticPath.dashboard;
      const scope = [
        "pages_manage_metadata",
        "pages_read_engagement",
        "pages_manage_posts",
        "pages_messaging",
        "pages_read_user_content",
        "public_profile",
        "pages_show_list",
      ].join(",");
      // window.open(
      //   `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`,
      //   "_blank"
      // );
      window.location.href = `https://www.facebook.com/v22.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&auth_type=rerequest`;

      //alert("Proceeding with Facebook Messenger setup...");
    } else {
      alert(`${channel} integration is coming soon!`);
    }
  };
  const channels = [
    // { name: "Instagram", icon: <Instagram size={24} className="text-pink-500" />, description: "Supercharge your social media marketing with Instagram Automation.", enabled: false },
    // { name: "TikTok", icon: <TiktokIcon size={24} className="text-black" />, description: "Elevate your marketing with TikTok's seamless automation.", enabled: false },
    // { name: "WhatsApp", icon: <WhatsAppIcon size={24} className="text-green-500" />, description: "Choose the most popular mobile messaging app in the world and reach 2 billion users.", enabled: false },
    {
      name: "Facebook Messenger",
      icon: <FaFacebookF size={24} className="text-blue-600" />,
      description:
        "Create Facebook Messenger automation to keep customers happy.",
      enabled: true,
    },
    // { name: "Telegram", icon: <TelegramIcon size={24} className="text-sky-500" />, description: "Power up your business with Telegram automation.", enabled: false },
  ];

  const nameAlphabetWithSpaceAndPeriodPattern =
    constants.namePatternCheckChatBot;
  const emailPattern = constants.emailPatternCheckChatBot;
  const passwordPattern = constants.passwordPatternCheckChatBot;
  const handleChangeTerms = () => {
    window.open("https://brlbd.com/", "_blank");
  };
  const handleChangePrivacyPolicy = () => {
    window.open("https://newgen-bd.com/", "_blank");
  };

  const handleChangeFirstName = (e: any) => {
    const trimmedValue = e.target.value.trim(); // Trim whitespace from the input
    setFirstName(e.target.value);
    if (trimmedValue.length === 0) {
      setErrorFirstName("This is required.");
      return;
    } else if (e.target.value.length < 1 || e.target.value === "") {
      setErrorFirstName("This is required.");
      return;
    } else if (
      e.target.value.length > 0 &&
      !nameAlphabetWithSpaceAndPeriodPattern.test(e.target.value)
    ) {
      setErrorFirstName("Only letters are allowed");

      setFirstName(e.target.value.replace(/[^a-zA-Z  ,.'-]/g, ""));
      return;
    } else {
      setErrorFirstName("");
    }
    // Clear any previous errors
    setErrorFirstName("");
  };
  const handleChangeLastName = (e: any) => {
    setLastName(e.target.value);

    if (e.target.value.length < 1 || e.target.value === "") {
      setErrorLastName("This is required.");
      return;
    } else if (
      e.target.value.length > 0 &&
      !nameAlphabetWithSpaceAndPeriodPattern.test(e.target.value)
    ) {
      setErrorLastName("Only letters are allowed");
      setLastName(e.target.value.replace(/[^a-zA-Z  ,.'-]/g, ""));
      return;
    } else {
      setErrorLastName("");
    }
    // Clear any previous errors
    setErrorLastName("");
  };
  const handleEmail = async (e: any) => {
    setEmail(e.target.value);

    if (e.target.value.length < 1 || e.target.value === "") {
      setErrorEmail("This is required.");
      return;
    } else if (
      e.target.value.length > 0 &&
      !emailPattern.test(e.target.value)
    ) {
      setErrorEmail("Please enter a valid email");

      setEmail(e.target.value.replace(/[\u0980-\u09FF]/g, ""));
      return;
    } else {
      setErrorEmail("");
    }
    // Clear any previous errors
    setErrorEmail("");
  };

  const handleChangePasswordShowHide = () => {
    setIsPasswordHide(!isPasswordHide);
  };
  const onChangePassword = (e: any) => {
    setPassword(e.target.value);

    if (e.target.value.length < 1 || e.target.value === "") {
      setErrorPassword("This is required.");
      return;
    } else if (
      e.target.value.length > 0 &&
      !passwordPattern.test(e.target.value)
    ) {
      // setErrorPassword(
      //   "Please use 8 or more characters with a mix of letters, numbers & symbols"
      // );
      setErrorPassword("");
      setPassword(e.target.value.replace(/[\u0980-\u09FF]/g, ""));
      return;
    } else {
      setErrorPassword("");
    }
    // Clear any previous errors
    // setErrorPassword("");
  };
  const handleSubmit = (e: any) => {
    e.preventDefault();

    let isValid = true;

    // Validate first name
    if (!firstName.trim()) {
      setErrorFirstName("This is required.");
      isValid = false;
    }

    // Validate last name
    if (!lastName.trim()) {
      setErrorLastName("This is required.");
      isValid = false;
    }

    // Validate email
    if (!email.trim()) {
      setErrorEmail("This is required.");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      setErrorEmail("Please enter a valid email.");
      isValid = false;
    }

    // Validate password
    if (!password.trim()) {
      setErrorPassword("This is required.");
      isValid = false;
    } else if (!passwordPattern.test(password)) {
      setErrorPassword(
        "Please use 8 or more characters with a mix of letters, numbers & symbols."
      );
      isValid = false;
    }

    // Validate terms and conditions
    if (!isTermsAndCondition) {
      setErrorCondition("Please accept terms and conditions.");
      isValid = false;
    }

    if (!isValid) return;

    setIsLoading(true);

    // Simulate form submission
    setTimeout(() => {
      console.log("Submitted data:", {
        firstName,
        lastName,
        email,
        password,
        termsAccepted: isTermsAndCondition,
      });

      setIsLoading(false);
      // Navigate to sign-in page
      router.push(staticPath.authSignIn);
    }, 1500);
  };

  // const navigateToSignIn = () => {
  //   // 👇️ navigate to /
  //   router.replace(staticPath.authSignIn);
  // };
  // const FB_APP_ID = 1452004559585377;
  // const REDIRECT_URI = staticPath.dashboard;
  // const navigateToSignIn = () => {
  //   window.location.href = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${FB_APP_ID}&redirect_uri=${REDIRECT_URI}&scope=pages_manage_metadata,pages_read_engagement,pages_manage_posts,pages_messaging`;
  // };

  const navigateToSignIn = () => {
    //const clientId = process.env.FB_APP_ID;
    const clientId = 1446178920087640;
    console.log("clientId", clientId);

    const redirectUri = staticPath.dashboard;
    const scope = [
      "pages_manage_metadata",
      "pages_read_engagement",
      "pages_manage_posts",
      "pages_messaging",
      "pages_read_user_content",
      "public_profile",
      "pages_show_list",
    ].join(",");
    // window.open(
    //   `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`,
    //   "_blank"
    // );
    window.location.href = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&auth_type=rerequest`;
  };
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white shadow-sm py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-300">
            Reply Master AI
          </Link>
          <Link
            href="/auth/signin"
            className="text-sm text-blue-600 hover:underline"
          >
            Already have an account? Sign In
          </Link>
        </div>
      </nav>

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-5xl">
          <div className="bg-white shadow-2xl rounded-xl md:grid md:grid-cols-12 overflow-hidden">
            <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-12 bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
              <Bot size={100} className="mb-6 opacity-75" strokeWidth={1.5} />
              <h1 className="text-4xl font-bold mb-3 text-center">
                Where would you like to start?
              </h1>
              <p className="text-lg text-center opacity-90">
                Don&apos;t worry, you can connect other channels later.
              </p>
            </div>

            <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
              <div className="md:hidden text-center mb-8">
                <Bot
                  size={60}
                  className="mx-auto mb-4 text-indigo-500"
                  strokeWidth={1.5}
                />
                <h1 className="text-3xl font-bold mb-2 text-gray-800">
                  Where would you like to start?
                </h1>
                <p className="text-gray-600 text-sm">
                  Don&apos;t worry, you can connect other channels later.
                </p>
              </div>

              <div className="space-y-4">
                {channels.map((channel) => (
                  <button
                    key={channel.name}
                    onClick={() =>
                      channel.enabled && handleChannelSelection(channel.name)
                    }
                    disabled={!channel.enabled}
                    className={`
                      w-full flex items-center p-4 rounded-lg border transition-all duration-300
                      ${
                        channel.enabled
                          ? "bg-white hover:bg-gray-50 hover:shadow-md cursor-pointer border-gray-300 focus:ring-2 focus:ring-blue-500"
                          : "bg-gray-100 opacity-60 cursor-not-allowed border-gray-200"
                      }
                    `}
                  >
                    <div
                      className={`mr-4 p-2 rounded-full border-2 ${
                        channel.enabled ? "bg-white" : "bg-gray-200"
                      }`}
                    >
                      {channel.icon}
                    </div>
                    <div className="text-left">
                      <h3
                        className={`font-semibold ${
                          channel.enabled ? "text-gray-800" : "text-gray-500"
                        }`}
                      >
                        {channel.name}
                      </h3>
                      <p
                        className={`text-sm ${
                          channel.enabled ? "text-gray-600" : "text-gray-400"
                        }`}
                      >
                        {channel.description}
                      </p>
                    </div>
                    {!channel.enabled && (
                      <span className="ml-auto text-xs font-semibold text-gray-400 bg-gray-200 px-2 py-1 rounded-full">
                        Coming Soon
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center">
        <div className="container mx-auto px-4 text-sm text-gray-500">
          <Link href="/terms-of-service" className="hover:underline mx-2">
            Terms of Service
          </Link>
          <span className="opacity-50">|</span>
          <Link href="/privacy-policy" className="hover:underline mx-2">
            Privacy Policy
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default MainSignUpCompopnent;

// components/FacebookLogin.tsx
// const MainSignUpCompopnent: React.FC = () => {
//   const fbLogin = () => {
//     const clientId = process.env.FB_APP_ID;
//     const redirectUri = staticPath.dashboard;
//     const scope = [
//       "pages_manage_metadata",
//       "pages_read_engagement",
//       "pages_manage_posts",
//       "pages_messaging",
//       "pages_read_user_content",
//       "public_profile",
//     ].join(",");

//     window.location.href = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;
//   };

//   return <button onClick={fbLogin}>Login with Facebook</button>;
// };

// export default MainSignUpCompopnent;
