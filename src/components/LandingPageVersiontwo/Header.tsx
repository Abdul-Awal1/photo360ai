"use client";
import { Menu, X } from "lucide-react";
import React, { useState, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

type NavLinkProps = {
  page: string;
  name: string;
  className?: string;
  isButton?: boolean;
  onClick?: () => void;
};

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // dropdown
  const [isOpen2, setIsOpen2] = useState(false); // dropdown

  const isHomePage = currentPage === "home";

  // Scroll listener: set isScrolled only on home page; otherwise header is "scrolled"
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    if (isHomePage) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
    } else {
      setIsScrolled(true);
    }

    return () => {
      if (isHomePage) {
        window.removeEventListener("scroll", handleScroll);
      }
    };
  }, [isHomePage]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const NavLink: React.FC<NavLinkProps> = ({
    page,
    name,
    className = "",
    isButton = false,
    onClick,
  }) => {
    const handleClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setCurrentPage(page);
      setMobileMenuOpen(false);
      if (onClick) onClick();
      window.scrollTo(0, 0);
    };

    if (isButton) {
      return (
        <a href={`#${page}`} onClick={handleClick} className={className}>
          {name}
        </a>
      );
    }

    const baseLinkColor =
      isHomePage && !isScrolled
        ? "text-gray-200 hover:text-white"
        : "text-gray-600 hover:text-violet-600";

    return (
      <a
        href={`#${page}`}
        onClick={handleClick}
        className={`${className} ${baseLinkColor} transition ${
          currentPage === page ? "text-violet-400 font-bold" : ""
        }`}
      >
        {name}
      </a>
    );
  };

  const headerClasses = `fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-in-out ${
    isHomePage && !isScrolled
      ? "bg-transparent border-b border-transparent"
      : "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200"
  }`;

  const titleColor = isHomePage && !isScrolled ? "text-white" : "text-gray-800";
  const mobileButtonColor =
    isHomePage && !isScrolled ? "text-white" : "text-gray-800";

  const [platformOpen, setPlatformOpen] = useState(false);
  const handleChangeContact = () => {
    window.open("/contact", "_blank");
  };
  const handleChangeSignIn = () => {
    window.location.href = "/auth/signin";
  };
  const handleChangeSignUp = () => {
    window.location.href = "/auth/signup";
  };
  const handleChangeTryDemo = () => {
    window.open("/try-demo", "_blank");
  };
  const handleChangeAffiliate = () => {
    window.open("/affiliate", "_blank");
  };
  const handleChangeFeatures = () => {
    window.open("/features", "_blank");
  };
  const handleChangeFacebook = () => {
    window.open("/platforms/facebook", "_blank");
  };
  const handleChangeInstagram = () => {
    window.open("/platforms/instagram", "_blank");
  };
  const handleChangeWhatsApp = () => {
    window.open("/platforms/whatsapp", "_blank");
  };
  const handleChangeTelegram = () => {
    window.open("/platforms/telegram", "_blank");
  };
  const handleChangeDiscord = () => {
    window.open("/platforms/discord", "_blank");
  };
  const handleChangeOrder = () => {
    window.open("/platforms/order", "_blank");
  };
  const handleChangePricing = () => {
    window.open("/pricing", "_blank");
  };
  const headerTextColor =
    isHomePage && !isScrolled ? "text-white" : "text-gray-600";
  const headerTextHover =
    isHomePage && !isScrolled ? "hover:text-white" : "hover:text-violet-600";

  return (
    <>
      {/* Header */}
      <header className={headerClasses}>
        <div className="container mx-auto px-4 sm:px-6 md:px-4 lg:px-8 py-4 flex justify-between items-center">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage("home");
            }}
            className={`text-lg md:text-sm lg:text-2xl font-bold transition-colors duration-300 ${titleColor}`}
          >
            <img
              src={isHomePage && !isScrolled ? "/Logo.svg" : "/blacklogo.svg"}
              alt="Reply Master AI Logo"
              className="w-58 h-8 md:w-[115px] md:h-7 lg:w-[140px] lg:h-8 xl:w-[232px]   transition-all duration-300"
            />
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-4 md:space-x-2 lg:space-x-6 items-center font-medium text-base md:text-sm lg:text-base">
            {/* <NavLink page="features" name="Features" /> */}
            <button
              onClick={handleChangeFeatures}
              className={`px-3 md:px-1 lg:px-3 py-2 text-sm md:text-sm lg:text-base transition-colors duration-300 ${headerTextColor} ${headerTextHover}`}
            >
              Features
            </button>
            <div
              className="relative group dropdown"
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            >
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`transition-colors duration-300 flex items-center ${headerTextColor} ${headerTextHover} `}
                aria-expanded={isOpen}
              >
                Platforms
                <FiChevronDown className="ml-2 text-sm" />
              </button>

              {isOpen && (
                <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-100 shadow-lg rounded-lg transition-all duration-200 z-50">
                  {/* <NavLink
                    page="platform-facebook"
                    name="Facebook"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  /> */}
                  <button
                    onClick={handleChangeFacebook}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  >
                    Facebook
                  </button>
                  {/* <NavLink
                    page="platform-instagram"
                    name="Instagram"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  /> */}
                  <button
                    onClick={handleChangeInstagram}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  >
                    Instagram
                  </button>
                  {/* <NavLink
                    page="platform-whatsapp"
                    name="WhatsApp"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  /> */}
                  <button
                    onClick={handleChangeWhatsApp}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  >
                    WhatsApp
                  </button>
                  <button
                    onClick={handleChangeTelegram}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  >
                    Telegram
                  </button>
                  <button
                    onClick={handleChangeDiscord}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  >
                    Discord
                  </button>
                  {/* <button
                    onClick={handleChangeOrder}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md"
                  >
                    Order Management
                  </button> */}
                </div>
              )}
            </div>

            {/* <NavLink page="affiliate" name="Affiliate" /> */}
            {/* <button
              onClick={handleChangeAffiliate}
              className={`px-3 md:px-1 lg:px-3 py-2 text-sm md:text-sm lg:text-base transition-colors duration-300 ${headerTextColor} ${headerTextHover}`}
            >
              Affiliate
            </button> */}
            {/* <NavLink page="pricing" name="Pricing" /> */}
            <button
              onClick={handleChangePricing}
              className={`transition-colors duration-300 ${headerTextColor} ${headerTextHover}`}
            >
              Pricing
            </button>
            {/* <NavLink page="contact" name="Contact" /> */}
            <button
              onClick={handleChangeContact}
              className={`transition-colors duration-300 ${headerTextColor} ${headerTextHover}`}
            >
              Contact
            </button>
            <div
              className="relative group dropdown"
              onMouseEnter={() => setIsOpen2(true)}
              onMouseLeave={() => setIsOpen2(false)}
            >
              <button
                onClick={() => setIsOpen2(!isOpen2)}
                className={`transition-colors duration-300 flex items-center ${headerTextColor} ${headerTextHover} `}
                aria-expanded={isOpen2}
              >
                Integration
                <FiChevronDown className="ml-2 text-sm" />
              </button>

              {isOpen2 && (
                <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-100 shadow-lg rounded-lg transition-all duration-200 z-50 mb-5">
                  <button
                    onClick={handleChangeOrder}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-violet-600 hover:text-white rounded-md mt-2 mb-2"
                  >
                    Order Management
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <button
              onClick={handleChangeTryDemo}
              className={`px-3 md:px-1 lg:px-3 py-2 text-sm md:text-sm lg:text-base transition-colors duration-300 ${headerTextColor} ${headerTextHover}`}
            >
              Try Demo
            </button>

            <button
              onClick={handleChangeSignIn}
              className={`px-3 md:px-0 lg:px-3 py-2 text-sm md:text-sm lg:text-base transition-colors duration-300 ${headerTextColor} ${headerTextHover}`}
            >
              Login
            </button>
            <button
              onClick={handleChangeSignUp}
              className={`font-semibold py-2 md:px-[8px] lg:px-5 rounded-lg transition ${
                isHomePage && !isScrolled
                  ? "bg-white text-violet-700 hover:bg-gray-200"
                  : "bg-violet-600 hover:bg-violet-700 text-white"
              }`}
            >
              Sign Up Free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-button"
            className={`md:hidden focus:outline-none transition-colors duration-300 ${mobileButtonColor}`}
            onClick={() => setMobileMenuOpen((s) => !s)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile overlay & drawer (rendered outside header as a sibling) */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[110] md:hidden"
          aria-modal="true"
          role="dialog"
          onClick={() => setMobileMenuOpen(false)}
        >
          {/* semi-transparent backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* right-side drawer */}
          <div
            className="absolute inset-y-0 right-0 w-[88%] max-w-sm bg-white rounded-l-2xl shadow-2xl p-6 transform transition-transform duration-300 ease-out"
            style={{ willChange: "transform" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
              aria-label="Close Menu"
            >
              <X className="w-6 h-6" />
            </button>

            <nav className="flex flex-col space-y-4 mt-6 text-lg">
              {/* --- Menu Links --- */}
              <NavLink
                page="features"
                name="Features"
                className="w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              />

              {/* PLATFORM DROPDOWN */}
              <div className="w-full">
                <button
                  onClick={() => setPlatformOpen((prev) => !prev)}
                  className="w-full flex justify-between items-center text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
                >
                  <span>Platform</span>
                  <FiChevronDown
                    className={`ml-2 transform transition-transform duration-300 ${
                      platformOpen ? "rotate-180 text-violet-600" : "rotate-0"
                    }`}
                  />
                </button>

                {/* Nested dropdown with nice design */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    platformOpen
                      ? "max-h-48 opacity-100 mt-2"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="bg-violet-50 rounded-lg p-3 shadow-inner border border-violet-100">
                    <div className="flex flex-col space-y-2 max-h-40 overflow-y-auto overflow-x-hidden pr-1 custom-scroll">
                      {/* Facebook */}
                      <button
                        onClick={handleChangeFacebook}
                        className="w-full text-gray-700 hover:bg-violet-600 hover:text-white py-2 px-3 rounded-md transition-all duration-200 font-medium"
                      >
                        Facebook
                      </button>

                      {/* Instagram */}
                      <button
                        onClick={handleChangeWhatsApp}
                        className="w-full text-gray-700 hover:bg-violet-600 hover:text-white py-2 px-3 rounded-md transition-all duration-200 font-medium"
                      >
                        Instagram
                      </button>

                      {/* WhatsApp */}
                      <button
                        onClick={handleChangeInstagram}
                        className="w-full text-gray-700 hover:bg-violet-600 hover:text-white py-2 px-3 rounded-md transition-all duration-200 font-medium"
                      >
                        WhatsApp
                      </button>
                      {/* Telegram */}
                      <button
                        onClick={handleChangeTelegram}
                        className="w-full text-gray-700 hover:bg-violet-600 hover:text-white py-2 px-3 rounded-md transition-all duration-200 font-medium"
                      >
                        Telegram
                      </button>

                      {/* Discord */}
                      <button
                        onClick={handleChangeDiscord}
                        className="w-full text-gray-700 hover:bg-violet-600 hover:text-white py-2 px-3 rounded-md transition-all duration-200 font-medium"
                      >
                        Discord
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              {/* Mobile View  */}
              {/* <NavLink
                page="affiliate"
                name="Affiliate"
                className="w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              /> */}
              {/* <button
                onClick={handleChangeAffiliate}
                className="flex justify-start items-start w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              >
                Affiliate
              </button> */}

              {/* <NavLink
                page="pricing"
                name="Pricing"
                className="w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              /> */}
              <button
                onClick={handleChangePricing}
                className="flex justify-start items-start w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              >
                Pricing
              </button>
              <button
                onClick={handleChangeContact}
                className="flex justify-start items-start w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              >
                Contact
              </button>

              <div className="border-t border-gray-200 w-full my-4" />

              {/* <NavLink
                page="try-demo"
                name="Try Demo"
                className=" w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              /> */}
              <button
                onClick={handleChangeTryDemo}
                className="flex justify-start items-start w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              >
                Try Demo
              </button>
              <button
                onClick={handleChangeSignIn}
                className="flex justify-start items-start w-full text-gray-800 hover:bg-violet-600 hover:text-white transition-all duration-200 py-2 px-3 rounded-md font-medium"
              >
                Login
              </button>

              <button
                onClick={handleChangeSignUp}
                className={`flex justify-start items-start w-full text-center font-semibold py-3 px-3 sm:px-5 rounded-lg transition-colors duration-300 ${
                  isHomePage && !isScrolled
                    ? "bg-white text-violet-700 hover:bg-gray-200"
                    : "bg-violet-600 hover:bg-violet-700 text-white"
                }`}
              >
                Sign Up Free
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
