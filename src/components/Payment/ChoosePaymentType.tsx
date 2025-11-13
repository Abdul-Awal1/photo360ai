"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams, useSearchParams } from "next/navigation";
import PhoneSettingsModal from "../Dashboard/Settings/PhoneSettingsModal";
import PaymentSkeletonLoader from "../Dashboard/Loader/PaymentSkeletonLoader";
const ChoosePaymentType: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const params = useParams();
  const id = params.id; // 👉 "6889edd75772d4cad0ec675f"
  const searchParams = useSearchParams();
  const billingCycle = searchParams.get("billingCycle");
  // Dummy plan data
  const [plan, setPlan] = useState({
    // packageName: "Premium",
    // price: 49,
    // billingCycle: "monthly",
    // features: [
    // 	"Unlimited event creation",
    // 	"Priority customer support",
    // 	"Advanced analytics dashboard",
    // 	"Custom branding options",
    // ],
  });
  const planFeatures: string[] = [
    "Auto-reply across Facebook, Instagram & WhatsApp",
    "AI-powered smart responses",
    "Negative feedback detection",
    "Analytics dashboard",
    "Team member (multi-admin) support",
    "Works across multiple platforms",
    "Manage multiple pages",
  ];
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [contactNumber, setContactNumber] = useState("");
  const closeModal = useCallback(() => setShowEditProfileModal(false), []);
  const openModal = useCallback(() => setShowEditProfileModal(true), []);
  const contactNumberPattern =
    /^\+?\d{1,3}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?/;
  const [contactNumberError, setContactNumberError] = useState("");
  const ContactRef = useRef(null);
  const [discount, setDiscount] = useState<any[]>([]);
  const [price, setPrice] = useState(0.0);
  useEffect(() => {
    // Smooth fade-in animation on mount
    const section = sectionRef.current;
    if (section) {
      setTimeout(() => {
        section.style.opacity = "1";
      }, 100);
    }
    getPlanById(id);
  }, []);
  const [isLoading, setIsLoading] = useState(true);
  const getPlanById = async (packageId: String) => {
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/subscription-plans/get-package-by-id`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: packageId }),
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
          setIsLoading(false);
        } else {
          console.log(data);
          getPrice(data);
          setPlan(data);
          setIsLoading(false);
        }
      })
      .catch((error) => {
        // console.error("Error:", error);
        setIsLoading(false);
      });
  };

  const handlePaymentSSL = (packageId: String) => {
    const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/sslcommerz/initiate-payment`;
    axios({
      method: "post",
      url: url,
      data: { packageId, packageMode: billingCycle },
      withCredentials: true,
    })
      .then(function (response) {
        console.log("reload", response);
        if (response.status === 200) {
          console.log("Payment initiation response:", response.data);
          if (response.data && response.data.GatewayPageURL) {
            window.location.href = response.data.GatewayPageURL; // Redirect to payment gateway
          } else {
            toast.error("Payment initiation failed. Please try again.");
          }
          setIsLoading(false);
        }
      })
      .catch(function (error) {
        console.error("Error initiating payment:", error);
        toast.error("Error initiating payment. Please try again.");
        setIsLoading(false);
      });
  };

  const handlePayment = async (packageId: String) => {
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/getUserInfo`,
      {
        method: "GET",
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
          setIsLoading(false);
        } else {
          if (data?.user?.phoneNumber) {
            handlePaymentSSL(packageId);
          } else {
            toast.error("Please update your contact number in profile.");
            setShowEditProfileModal(true);
            setContactNumberError("");
          }
          setIsLoading(false);
        }
      })
      .catch((error) => {
        // console.error("Error:", error);
        setIsLoading(false);
      });
  };

  const handleChangeContactNumber = (e) => {
    const number = e.target.value;
    const valid = contactNumberPattern.test(number);
    setContactNumber(number);

    if (number.trim() === "") {
      setContactNumberError("This is required.");
    } else {
      if (valid) {
        setContactNumberError("");
      } else {
        setContactNumberError("Invalid phone number");
      }
    }
  };

  const handleSaveProfile = () => {
    setContactNumberError("");
    // setAccount(editableAccount);

    // In a real app, you would also save this to the database.
    // For now, we just update the local state.
    if (contactNumber.trim().length < 1 && contactNumber.trim() === "") {
      setContactNumberError("This is required.");
      ContactRef.current.focus();
      return;
    } else if (
      contactNumber.trim().length > 1 &&
      !contactNumberPattern.test(contactNumber)
    ) {
      setContactNumberError("Invalid phone number");
      ContactRef.current.focus();
      return;
    }

    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/update-phone-number`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phoneNumber: contactNumber }), // body must be a JSON string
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
          setIsLoading(false);
        } else if (data.status === 200) {
          // setIsLoading(false);
          // setIsLoading(false);
          setIsLoading(false);
          toast.success(`Phone number updated successfully!`);
          handlePaymentSSL(id);
          setShowEditProfileModal(false);
        } else {
          toast.error(data.message);
          setIsLoading(false);
        }
      })
      .catch((error) => {
        //setIsLoading(false);
        toast.error(error.message);
        setIsLoading(false);
        // console.error("Error:", error);
      });
  };
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const numParticles = 100;

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = "rgba(255, 255, 255, 0.5)";
      }
      update() {
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        this.x += this.speedX;
        this.y += this.speedY;
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      particles = [];
      for (let i = 0; i < numParticles; i++) {
        particles.push(
          new Particle(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          )
        );
      }
    }

    let animationFrameId;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    }

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    init();
    animate();

    window.addEventListener("resize", handleResize);

    // Cleanup function
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const getAllDiscounts = async () => {
    try {
      const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/discount/get-discount`;
      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const data = await response.json();

      if (data?.data?.length > 0) {
        // take first active discount
        const active = data.data.find((d: any) => d.isActive);
        if (active) {
          setDiscount(active.discount);
          return active.discount;
        }
      }
      return 0;
    } catch (err) {
      console.error("Error fetching discount:", err);
      return 0;
    }
  };

  const getPrice = async (plan: any) => {
    let basePrice = plan.price;
    let finalPrice = basePrice;

    if (billingCycle === "yearly") {
      basePrice = plan.price * 12;
      finalPrice = basePrice;

      console.log("Yearly subscription selected discount", discount);
      const tempDiscount = await getAllDiscounts();
      // Apply backend discount only for yearly
      if (tempDiscount > 0) {
        finalPrice = finalPrice - (finalPrice * tempDiscount) / 100;
      }
    } else {
      const tempDiscount = await getAllDiscounts();
      basePrice = plan.price;
      finalPrice = basePrice;

      // Apply backend discount only for yearly
      if (tempDiscount > 0) {
        finalPrice = finalPrice - (finalPrice * tempDiscount) / 100;
      }
    }

    // Apply plan-specific discount
    if (plan.isDiscountActive) {
      if (plan.discountPercentage > 0) {
        finalPrice = finalPrice - (finalPrice * plan.discountPercentage) / 100;
      } else if (plan.discountAmount > 0) {
        finalPrice = finalPrice - plan.discountAmount;
      }
    }

    const savedAmount = basePrice - finalPrice;
    const savedPercent = (savedAmount / basePrice) * 100;
    setPrice(finalPrice.toFixed(2));
    // return {
    // 	basePrice: basePrice.toFixed(0),
    // 	finalPrice: finalPrice.toFixed(0),
    // 	savedAmount: savedAmount.toFixed(0),
    // 	savedPercent: savedPercent.toFixed(0),
    // };
  };

  return (
    <>
      {isLoading ? (
        <>
          <PaymentSkeletonLoader />
        </>
      ) : (
        <>
          {" "}
          <div className="gradient-bg text-white">
            <canvas
              ref={canvasRef}
              id="particles"
              className="fixed inset-0 -z-10 pointer-events-none"
            ></canvas>
            <div
              ref={sectionRef}
              className="min-h-screen flex items-center justify-center p-4 transition-opacity duration-500 opacity-0 "
            >
              <div className="w-full max-w-2xl">
                <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 text-white border border-white border-opacity-20">
                  {/* Title */}
                  <h2 className="text-3xl font-bold text-center mb-2">
                    Complete Your Purchase
                  </h2>
                  <p className="text-center text-white text-opacity-80 mb-8">
                    You're one step away from unlocking amazing features.
                  </p>

                  {/* Selected Plan */}
                  <div className="bg-white bg-opacity-20 p-6 mb-8 text-center rounded-xl max-w-md mx-auto text-white">
                    <p className="text-lg">You have selected the</p>
                    <p className="text-4xl font-bold my-2">
                      {plan?.packageName} Plan
                    </p>
                    <p className="text-2xl font-light">
                      <span className="font-bold">${price}</span> /{" "}
                      {billingCycle === "monthly" ? "month" : "year"}
                    </p>
                    {/* Plan Features */}
                    <ul className="mt-4 space-y-3 text-left sm:ml-14">
                      {planFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          {/* Check Icon */}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-5 h-5 text-green-400 flex-shrink-0 mt-1"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>

                          {/* Feature Text */}
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Payment Methods */}
                  <h3 className="text-xl font-semibold text-center mb-6">
                    Choose Your Payment Method
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Stripe Button */}
                    <button className="group bg-white text-gray-800 rounded-lg p-6 text-center transition-all duration-300 hover:bg-gray-100 hover:shadow-2xl hover:-translate-y-1 transform">
                      <img
                        src="/stripebig.png"
                        alt="Stripe"
                        className="h-10 mx-auto  transition-transform duration-300 group-hover:scale-110"
                      />
                      {/* <p className="font-semibold text-lg">Pay with Stripe</p>
              <p className="text-sm text-gray-500">Credit & Debit Cards</p> */}
                    </button>

                    {/* SSLCommerz Button */}
                    <button
                      onClick={() => handlePayment(id)}
                      className="group bg-white text-gray-800 rounded-lg p-6 text-center transition-all duration-300 hover:bg-gray-100 hover:shadow-2xl hover:-translate-y-1 transform"
                    >
                      <img
                        src="/sslbig.png"
                        alt="SSLCommerz"
                        className="h-10 mx-auto  transition-transform duration-300 group-hover:scale-110"
                      />
                      {/* <p className="font-semibold text-lg">Pay with SSLCommerz</p>
              <p className="text-sm text-gray-500">Local & Mobile Banking</p> */}
                    </button>
                  </div>
                </div>
              </div>
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                pauseOnHover
                draggable
              />

              {/* Edit Profile Modal */}
              <PhoneSettingsModal
                isOpen={showEditProfileModal}
                onClose={closeModal}
                title="Edit Phone"
                size="max-w-xl"
              >
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="editPhone"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Phone Number:
                    </label>
                    <input
                      type="text"
                      id="editPhone"
                      value={contactNumber}
                      autoComplete="off"
                      onChange={(e) => handleChangeContactNumber(e)}
                      className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm 
               bg-white text-gray-900 
               dark:bg-gray-800 dark:text-white dark:border-gray-600
               focus:border-indigo-500 focus:ring focus:ring-indigo-300 focus:ring-opacity-50"
                      ref={ContactRef}
                    />
                    {contactNumberError && (
                      <div className="text-[#ef4444] text-base font-semibold">
                        {contactNumberError}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-end pt-4 border-t mt-4 space-x-2">
                    <button
                      onClick={() => {
                        closeModal();
                        setContactNumber("");
                        setContactNumberError("");
                      }}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 ease-in-out"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveProfile}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 ease-in-out"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </PhoneSettingsModal>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ChoosePaymentType;
