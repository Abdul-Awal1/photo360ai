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
  EyeOff,
  Eye,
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
    // console.log(`Selected channel: ${channel}`);
    if (channel === "Facebook Messenger") {
      const clientId = 1446178920087640;
      // console.log("clientId", clientId);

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

  const handleChangeFirstName = (e) => {
    const value = e.target.value;
    setFirstName(value);
    if (!value.trim()) {
      setErrorFirstName("First name is required.");
    } else if (!nameAlphabetWithSpaceAndPeriodPattern.test(value)) {
      setErrorFirstName("Only letters and spaces are allowed.");
    } else {
      setErrorFirstName("");
    }
  };

  const handleChangeLastName = (e) => {
    const value = e.target.value;
    setLastName(value);
    if (!value.trim()) {
      setErrorLastName("Last name is required.");
    } else if (!nameAlphabetWithSpaceAndPeriodPattern.test(value)) {
      setErrorLastName("Only letters and spaces are allowed.");
    } else {
      setErrorLastName("");
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (!value.trim()) {
      setErrorEmail("Email is required.");
    } else if (!emailPattern.test(value)) {
      setErrorEmail("Please enter a valid email address.");
    } else {
      setErrorEmail("");
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (!value) {
      setErrorPassword("Password is required.");
    } else if (!passwordPattern.test(value)) {
      setErrorPassword("Password does not meet the requirements.");
    } else {
      setErrorPassword("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Reset previous errors
    setErrorFirstName("");
    setErrorLastName("");
    setErrorEmail("");
    setErrorPassword("");
    setErrorCondition("");

    let isValid = true;
    console.log("helllo", firstName);
    if (!firstName.trim()) {
      setErrorFirstName("First name is required.");
      document.getElementById("firstName")?.focus();
      isValid = false;
    }
    if (!lastName.trim()) {
      setErrorLastName("Last name is required.");
      document.getElementById("lastName")?.focus();
      isValid = false;
    }
    if (!email.trim()) {
      setErrorEmail("Email is required.");
      document.getElementById("email")?.focus();
      isValid = false;
    } else if (!emailPattern.test(email)) {
      setErrorEmail("Please enter a valid email address.");
      document.getElementById("email")?.focus();

      isValid = false;
    }
    if (!password) {
      setErrorPassword("Password is required.");
      document.getElementById("password")?.focus();

      isValid = false;
    } else if (!passwordPattern.test(password)) {
      setErrorPassword("Password does not meet the requirements.");
      document.getElementById("password")?.focus();

      isValid = false;
    }
    if (!isTermsAndCondition) {
      setErrorCondition("You must agree to the terms.");
      document.getElementById("lastName")?.focus();

      isValid = false;
    }

    if (!isValid) {
      return;
    }

    setIsLoading(true);
    console.log("Form Submitted:", { firstName, lastName, email, password });
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // In a real app, you would handle success differently.
      // For this environment, we can't use alert(). We'll log to console.
      console.log("Sign up successful!");
    }, 2000);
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
    // console.log("clientId", clientId);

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
      <nav className="gradient-bg-hero shadow-sm py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl md:text-sm lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            {/* <img src="/images/rm.png" alt="Logo" className="w-100 h-20" /> */}
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-36 sm:w-56 sm:h-8"
            />
          </Link>
          <Link
            href="/auth/signin"
            className="text-xs sm:text-sm text-white hover:underline"
          >
            Already have an account? Sign In
          </Link>
        </div>
      </nav>

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-5xl">
          <div className="bg-white shadow-2xl rounded-xl md:grid md:grid-cols-12 overflow-hidden">
            <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-12 gradient-bg-hero text-white">
              <img
                src="/Icon_W.svg"
                alt="Reply Master Icon"
                className="w-32 h-32 mb-6 opacity-90"
              />
              <h1 className="text-4xl font-bold mb-3 text-center">
                Start Your Journey
              </h1>
              <p className="text-lg text-center opacity-90">
                Create an account to unlock powerful automation tools.
              </p>
            </div>

            <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
              <div className="md:hidden text-center mb-8">
                {/* <Bot
                  size={60}
                  className="mx-auto mb-4 text-indigo-500"
                  strokeWidth={1.5}
                /> */}
                <img
                  src="/Logo.svg"
                  alt="Reply Master AI Logo"
                  className="w-58 h-8"
                />
                <h1 className="text-3xl font-bold mb-2 text-gray-800">
                  Start Your Journey
                </h1>
                <p className="text-gray-600 text-sm">
                  {" "}
                  Create an account to unlock powerful automation tools.
                </p>
              </div>

              {/* --- SIGN UP FORM STARTS HERE --- */}
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={handleChangeFirstName}
                      placeholder="John"
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errorFirstName
                          ? "border-black focus:ring-black"
                          : "border-gray-300 focus:ring-indigo-500"
                      }`}
                      required
                    />
                    {errorFirstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errorFirstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={handleChangeLastName}
                      placeholder="Doe"
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errorLastName
                          ? "border-black focus:ring-black"
                          : "border-gray-300 focus:ring-indigo-500"
                      }`}
                      required
                    />
                    {errorLastName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errorLastName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errorEmail
                        ? "border-black focus:ring-black"
                        : "border-gray-300 focus:ring-indigo-500"
                    }`}
                    required
                  />
                  {errorEmail && (
                    <p className="text-red-500 text-xs mt-1">{errorEmail}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={isPasswordHide ? "password" : "text"}
                      value={password}
                      onChange={handlePasswordChange}
                      placeholder="Enter your password"
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errorPassword
                          ? "border-black focus:ring-black"
                          : "border-gray-300 focus:ring-indigo-500"
                      }`}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setIsPasswordHide(!isPasswordHide)}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600"
                    >
                      {isPasswordHide ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                  {errorPassword && (
                    <p className="text-red-500 text-xs mt-1">{errorPassword}</p>
                  )}
                </div>

                {password.length > 0 && (
                  <div className="text-xs text-gray-600">
                    <PasswordChecklist
                      rules={[
                        "minLength",
                        "specialChar",
                        "number",
                        "capital",
                        "lowercase",
                      ]}
                      minLength={8}
                      value={password}
                      messages={{
                        minLength: "At least 8 characters.",
                        specialChar: "A special character.",
                        number: "A number.",
                        capital: "An uppercase letter.",
                        lowercase: "A lowercase letter.",
                      }}
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="terms"
                        name="terms"
                        type="checkbox"
                        checked={isTermsAndCondition}
                        onChange={(e) =>
                          setIsTermsAndCondition(e.target.checked)
                        }
                        className={`focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded ${
                          errorCondition ? "border-red-500" : ""
                        }`}
                      />
                    </div>

                    <div className="ml-3 text-sm">
                      <label
                        htmlFor="terms"
                        className="font-medium text-gray-700"
                      >
                        I agree to the{" "}
                        <a
                          href="/terms"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          Terms
                        </a>{" "}
                        and{" "}
                        <a
                          href="/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          Privacy Policy
                        </a>
                      </label>
                    </div>
                  </div>
                  {errorCondition && (
                    <p className="text-red-500 text-xs mt-1">
                      {errorCondition}
                    </p>
                  )}
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed"
                  >
                    {isLoading ? "Creating Account..." : "Sign Up"}
                  </button>
                </div>
              </form>
              {/* --- SIGN UP FORM ENDS HERE --- */}
            </div>
          </div>
        </div>
      </main>
      {/* <footer className="py-8 text-center">
        <div className="container mx-auto px-4 text-sm text-gray-500">
          <Link href="/terms-of-service" className="hover:underline mx-2">
            Terms of Service
          </Link>
          <span className="opacity-50">|</span>
          <Link href="/privacy-policy" className="hover:underline mx-2">
            Privacy Policy
          </Link>
        </div>
      </footer> */}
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

// <main className="flex-grow flex items-center justify-center p-4">
//   <div className="w-full max-w-5xl">
//     <div className="bg-white shadow-2xl rounded-xl md:grid md:grid-cols-12 overflow-hidden">
//       <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center p-12 gradient-bg-hero  text-white">
//         {/* <Bot size={100} className="mb-6 opacity-75" strokeWidth={1.5} /> */}
//         <img
//           src="/Icon_W.svg"
//           alt="Reply Master AI Logo"
//           className="w-[200px] h-[100px] mb-6 opacity-75"
//         />
//         <h1 className="text-4xl font-bold mb-3 text-center">
//           Where would you like to start?
//         </h1>
//         <p className="text-lg text-center opacity-90">
//           Don&apos;t worry, you can connect other channels later.
//         </p>
//       </div>

//       <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
//         <div className="md:hidden text-center mb-8">
//           <Bot
//             size={60}
//             className="mx-auto mb-4 text-indigo-500"
//             strokeWidth={1.5}
//           />
//           <h1 className="text-3xl font-bold mb-2 text-gray-800">
//             Where would you like to start?
//           </h1>
//           <p className="text-gray-600 text-sm">
//             Don&apos;t worry, you can connect other channels later.
//           </p>
//         </div>

//         {/* <div className="space-y-4">
//           {channels.map((channel) => (
//             <button
//               key={channel.name}
//               onClick={() =>
//                 channel.enabled && handleChannelSelection(channel.name)
//               }
//               disabled={!channel.enabled}
//               className={`
//                 w-full flex items-center p-4 rounded-lg border transition-all duration-300
//                 ${
//                   channel.enabled
//                     ? "bg-white hover:bg-gray-50 hover:shadow-md cursor-pointer border-gray-300 focus:ring-2 focus:ring-blue-500"
//                     : "bg-gray-100 opacity-60 cursor-not-allowed border-gray-200"
//                 }
//               `}
//             >
//               <div
//                 className={`mr-4 p-2 rounded-full border-2 ${
//                   channel.enabled ? "bg-white" : "bg-gray-200"
//                 }`}
//               >
//                 {channel.icon}
//               </div>
//               <div className="text-left">
//                 <h3
//                   className={`font-semibold ${
//                     channel.enabled ? "text-gray-800" : "text-gray-500"
//                   }`}
//                 >
//                   {channel.name}
//                 </h3>
//                 <p
//                   className={`text-sm ${
//                     channel.enabled ? "text-gray-600" : "text-gray-400"
//                   }`}
//                 >
//                   {channel.description}
//                 </p>
//               </div>
//               {!channel.enabled && (
//                 <span className="ml-auto text-xs font-semibold text-gray-400 bg-gray-200 px-2 py-1 rounded-full">
//                   Coming Soon
//                 </span>
//               )}
//             </button>
//           ))}
//         </div> */}
//       </div>
//     </div>
//   </div>
// </main>
