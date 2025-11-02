"use client";
import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";

// SVG Icon for the success message
const CheckCircleIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="64"
		height="64"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		className="text-green-500">
		<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
		<polyline points="22 4 12 14.01 9 11.01"></polyline>
	</svg>
);

const PaymentSuccess = () => {
	// State for mobile menu
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	// State for Firebase authentication
	const [auth, setAuth] = useState(null);
	const [db, setDb] = useState(null);
	const [userId, setUserId] = useState(null);
	const [isAuthReady, setIsAuthReady] = useState(false);
	const [paymentInfo, setPaymentInfo] = useState({});
	const params = useParams();
	const id = params.id; // 👉 "6889edd75772d4cad0ec675f"
	// Toggle mobile menu
	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen);
	};

	useEffect(() => {
		if (id) {
			getPaymentInfobyId(id);
		}
	}, [id]);

	const getPaymentInfobyId = async (transId: String) => {
		fetch(
			`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/sslcommerz/get-payment-info/${transId}`,
			{
				method: "POST",
				credentials: "include", // correct placement
				headers: {
					"Content-Type": "application/json",
				},
			}
		)
			.then((response) => {
				// console.log("reload", response);
				return response.json();
			})
			.then((data) => {
				if (data.status === 410) {
					localStorage.clear();
					window.location.replace("/auth/signin");
				} else {
					console.log(data);
					setPaymentInfo(data);
				}
			})
			.catch((error) => {
				// console.error("Error:", error);
			});
	};

	return (
		<div className="min-h-screen flex flex-col bg-gray-50 font-sans">
			{/* Navbar */}
			{/* <nav className="bg-blue-600 shadow-md py-4 z-50 relative">
        <div className="container mx-auto flex justify-between items-center px-4">
          <a href="#" className="text-2xl font-bold text-white">
            Reply Master AI
          </a>
          <ul className="hidden lg:flex space-x-6 items-center">
            <li>
              <a
                href="#"
                className="text-blue-100 hover:text-white font-medium transition duration-300 px-3 py-2 rounded-md"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-100 hover:text-white font-medium transition duration-300 px-3 py-2 rounded-md"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-100 hover:text-white font-medium transition duration-300 px-3 py-2 rounded-md"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-100 hover:text-white font-medium transition duration-300 px-3 py-2 rounded-md"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#"
                className="bg-white text-blue-600 px-5 py-2 rounded-full font-semibold hover:bg-blue-100 transition duration-300 shadow-md"
              >
                Login
              </a>
            </li>
          </ul>
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden text-blue-100 hover:text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
        <div
          className={`mobile-menu lg:hidden bg-blue-700 shadow-lg py-2 px-4 ${
            isMobileMenuOpen ? "block" : "hidden"
          }`}
        >
          <ul className="flex flex-col space-y-3">
            <li>
              <a
                href="#"
                className="block py-2 text-blue-100 hover:text-white font-medium"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block py-2 text-blue-100 hover:text-white font-medium"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block py-2 text-blue-100 hover:text-white font-medium"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block py-2 text-blue-100 hover:text-white font-medium"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block py-2 text-white bg-blue-600 rounded-md text-center font-medium"
              >
                Login
              </a>
            </li>
          </ul>
        </div>
      </nav> */}

			{/* Hero Section */}
			<section className="gradient-bg-hero text-white py-28 text-center rounded-b-3xl shadow-xl">
				<div className="container mx-auto px-4">
					<h1 className="text-4xl md:text-5xl font-extrabold mb-4">
						Payment Successful!
					</h1>
					<p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
						Thank you for your purchase. Your account has been upgraded.
					</p>
				</div>
			</section>

			{/* Payment Success Content Section */}
			<section className="py-16 md:py-20 flex-grow">
				<div className="container mx-auto px-4">
					<div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg text-center">
						<div className="flex justify-center mb-6">
							<CheckCircleIcon />
						</div>
						<h2 className="text-3xl font-bold text-gray-800 mb-4">
							Thank You for Your Order!
						</h2>
						<p className="text-gray-600 mb-8 text-lg">
							We've received your payment and your subscription is now active. A
							confirmation receipt has been sent to your email address.
						</p>

						<div className="bg-gray-100 rounded-lg p-6 mb-8 text-left">
							<h4 className="text-lg font-semibold text-gray-700 mb-4">
								Transaction Summary
							</h4>
							<div className="flex justify-between items-center mb-2">
								<span className="text-gray-600">Plan:</span>
								<span className="font-bold text-gray-800">
									{paymentInfo?.planName}{" "}
									{paymentInfo?.payment?.packageMode === "monthly"
										? "Monthly"
										: paymentInfo?.payment?.packageMode === "yearly"
										? "Yearly"
										: paymentInfo?.payment?.packageMode}
								</span>
							</div>
							<div className="flex justify-between items-center mb-2">
								<span className="text-gray-600">Amount Paid:</span>
								<span className="font-bold text-gray-800">
									${paymentInfo?.payment?.dollarAmount}
								</span>
							</div>
							<div className="flex justify-between items-center">
								<span className="text-gray-600">Transaction ID:</span>
								<span className="font-mono text-sm text-gray-600 bg-gray-200 px-2 py-1 rounded">
									{paymentInfo?.payment?.tranId}
								</span>
							</div>
						</div>

						<a
							href="/dashboard"
							className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300 shadow-md">
							Go to Your Dashboard
						</a>
					</div>
				</div>
			</section>

			{/* Footer */}
			{/* <footer className="bg-gray-800 text-white py-8 text-center mt-auto">
        <div className="container mx-auto px-4">
          <p>&copy; 2025 Reply Master AI. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </footer> */}
		</div>
	);
};

export default PaymentSuccess;
