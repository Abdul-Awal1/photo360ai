// "use client";
// import React, { useState, useEffect } from "react";
interface FooterProps {
  setCurrentPage: (page: string) => void;
}
// const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => (
//   <footer className="bg-gray-800 text-white">
//     <div className="container mx-auto px-6 py-12">
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//         <div>
//           <h3 className="text-xl font-bold mb-4">
//             <span className="gradient-text">Reply Master</span> AI
//           </h3>
//           <p className="text-gray-400">
//             The future of social media management.
//           </p>
//         </div>
//         <div>
//           <h4 className="font-semibold text-white mb-4">Product</h4>
//           <ul className="space-y-2 text-gray-400">
//             <li>
//               <a
//                 href="#features"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("features");
//                 }}
//                 className="hover:text-white"
//               >
//                 Features
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#pricing"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("pricing");
//                 }}
//                 className="hover:text-white"
//               >
//                 Pricing
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#affiliate"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("affiliate");
//                 }}
//                 className="hover:text-white"
//               >
//                 Affiliate
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div>
//           <h4 className="font-semibold text-white mb-4">Company</h4>
//           <ul className="space-y-2 text-gray-400">
//             <li>
//               <a
//                 href="#about"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("about");
//                 }}
//                 className="hover:text-white"
//               >
//                 About Us
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#blog"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("blog");
//                 }}
//                 className="hover:text-white"
//               >
//                 Blog
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#support"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("support");
//                 }}
//                 className="hover:text-white"
//               >
//                 Support
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#contact"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("contact");
//                 }}
//                 className="hover:text-white"
//               >
//                 Contact
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div>
//           <h4 className="font-semibold text-white mb-4">Legal</h4>
//           <ul className="space-y-2 text-gray-400">
//             <li>
//               <a
//                 href="#terms"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("terms");
//                 }}
//                 className="hover:text-white"
//               >
//                 Terms of Service
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#privacy"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("privacy");
//                 }}
//                 className="hover:text-white"
//               >
//                 Privacy Policy
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#gdpr"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("gdpr");
//                 }}
//                 className="hover:text-white"
//               >
//                 GDPR Policy
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#refund"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setCurrentPage("refund");
//                 }}
//                 className="hover:text-white"
//               >
//                 Refund Policy
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>
//       <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center">
//         <p className="text-gray-400">
//           &copy; 2025 Reply Master AI. All rights reserved.
//         </p>
//         <div className="flex space-x-4 mt-4 sm:mt-0">
//           <a href="#" className="text-gray-400 hover:text-white">
//             <i className="fab fa-twitter"></i>
//           </a>
//           <a href="#" className="text-gray-400 hover:text-white">
//             <i className="fab fa-linkedin"></i>
//           </a>
//           <a href="#" className="text-gray-400 hover:text-white">
//             <i className="fab fa-facebook"></i>
//           </a>
//         </div>
//       </div>
//     </div>
//   </footer>
// );
// export default Footer;

import React, { useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaStripeS,
} from "react-icons/fa";
import { Mail, MapPin, Phone, Send } from "lucide-react";
// import SmoothScrollLink from "./SmoothScrollLink";
import { SiX } from "react-icons/si";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// Dummy data for social links and payment methods
const socialLinks = [
  {
    href: "https://www.facebook.com/replymasteraitool",
    icon: <FaFacebookF size={16} />,
  },
  { href: "https://x.com/MasterRepl93275", icon: <SiX size={16} /> },
  {
    href: "https://www.linkedin.com/company/108109138/",
    icon: <FaLinkedinIn size={16} />,
  },
];

// const paymentMethods = ["Visa", "MasterCard", "PayPal", "Stripe"];
const paymentIcons = [
  { name: "Visa", icon: <FaCcVisa size={32} /> },
  { name: "MasterCard", icon: <FaCcMastercard size={32} /> },
  { name: "PayPal", icon: <FaCcPaypal size={32} /> },
  { name: "Stripe", icon: <FaStripeS size={32} /> },
];
interface FooterProps {
  setCurrentPage: (page: string) => void;
}
// const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => (
const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const handleChangeTerms = () => {
    window.open("/terms", "_blank");
  };
  const handleChangeRefund = () => {
    window.open("/refund-policy", "_blank");
  };
  const handleChangeGDPR = () => {
    window.open("/gdpr-policy", "_blank");
  };

  const handleChangePrivacyPolicy = () => {
    window.open("/privacy", "_blank");
  };
  const handleChangeBlog = () => {
    window.open("/blog", "_blank");
  };
  const handleChangeContact = () => {
    window.open("/contact", "_blank");
  };
  const handleChangeAboutUs = () => {
    window.open("/about", "_blank");
  };
  const handleChangeFeatures = () => {
    window.open("/features", "_blank");
  };
  const handleChangeSupport = () => {
    window.open(
      "https://support.replymaster.ai/customer_support/form",
      "_blank"
    );
  };
  const [user_email, setUserEmail] = useState("");

  const postUserEmail = async (e) => {
    e.preventDefault();
    console;
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/promotion/add-promotional-email
`,
      {
        method: "POST",
        //credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: user_email }), // body must be a JSON string
      }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data.status === 200) {
          toast.success(`Email added successfully!`);
          setUserEmail("");
        } else {
          toast.error("Failed to add email");
        }
        // console.log("reload", data);
      })
      .catch((error) => {
        toast.error("Failed to add email");
        // console.error("Error:", error);
      });
  };
  return (
    <>
      <footer className="bg-gray-900 text-gray-400">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 ">
          {/* Top section with links */}
          <div className="grid grid-cols-1 gap-8 text-left sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mb-8">
            {/* Column 1: Company Info */}
            <div>
              <h3 className="font-semibold text-white mb-4">Reply Master AI</h3>
              <ul className="space-y-2">
                {/* <li className="flex items-center">
                  <MapPin
                    size={18}
                    className="mr-3 mt-0 flex-shrink-0 text-gray-500"
                  />
                  <span className="-mt-[8px]">
                    <br />
                    Lalmatia, Mohammadpur,
                    <br />
                    Dhaka 1207
                  </span>
                </li> */}
                {/* <li className="flex items-start">
                  <Phone
                    size={18}
                    className="mr-3 mt-1 flex-shrink-0 text-gray-500"
                  />
                  <span>+8801707081370</span>
                </li> */}

                <li className="flex items-start">
                  <Mail
                    size={18}
                    className="mr-3 mt-1 flex-shrink-0 text-gray-500"
                  />
                  <a
                    href="mailto:hello@replymaster.ai"
                    className="hover:text-white transition-colors"
                  >
                    hello@replymaster.ai
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeFeatures();
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Features
                  </a>
                </li>

                <li>
                  <a
                    href="#pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentPage("pricing");
                    }}
                    className="hover:text-white"
                  >
                    Pricing
                  </a>
                </li>

                {/* <li>
                  <a
                    href="#affiliate"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentPage("affiliate");
                    }}
                    className="hover:text-white"
                  >
                    Affiliate
                  </a>
                </li> */}
                {/* <li>
                <a href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/contactus"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li> */}
              </ul>
            </div>

            {/* Column 3: Help */}
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeAboutUs();
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeBlog();
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeContact();
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeSupport();
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Support
                  </a>
                </li>
                {/* <li>
                <a href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/contactus"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li> */}
              </ul>
            </div>
            {/* Column 4: Be Social */}
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                {/* <li>
                <a href="#" className="hover:text-white transition-colors">
                  Support
                </a>
              </li> */}
                <li>
                  {/* <SmoothScrollLink
                    href="#faqs"
                    className="hover:text-white transition-colors"
                  >
                    FAQ
                  </SmoothScrollLink> */}
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeRefund();
                    }}
                    className="hover:text-white"
                  >
                    Refund Policy
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeGDPR();
                    }}
                    className="hover:text-white"
                  >
                    GDPR Policy
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangeTerms();
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleChangePrivacyPolicy();
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 ">Stay Updated</h4>
              <p className=" mb-4">
                Get the latest news and updates from our team.
              </p>
              <form className="flex" onSubmit={postUserEmail}>
                <input
                  value={user_email}
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-l-md bg-gray-800 px-4 py-2 text-sm text-white border border-transparent   transition duration-200"
                  onChange={(e) => setUserEmail(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={!user_email}
                  className={`rounded-r-md px-4 py-2 transition-colors 
                  ${
                    !user_email
                      ? "bg-gray-400 cursor-not-allowed text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }
                `}
                >
                  <Send size={20} />
                </button>
              </form>
              <div className="flex space-x-4 mt-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="bg-gray-700 hover:bg-blue-600 text-white p-2 rounded-full transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom section with copyright */}
          <div className="text-center text-sm border-t border-gray-800 pt-8">
            <p>
              &copy; {new Date().getFullYear()} Reply Master AI. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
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

export default Footer;
