"use client";
import React, { useState, useEffect } from "react";
import {
  HiOutlineDocumentText,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineUserGroup,
  HiOutlineDeviceMobile,
} from "react-icons/hi";
import { FaRegSadTear } from "react-icons/fa";
import { MdOutlinePages } from "react-icons/md";
import axios from "axios";
import PackageSkeleton from "@/components/Dashboard/Loader/PackageSkeleton";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAllPackages();
  }, []);

  const getAllPackages = async () => {
    const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/subscription-plans/get-all-packages`;

    axios({
      method: "post",
      url: url,
      withCredentials: true,
    })
      .then(function (response) {
        if (response.status === 200) {
          // console.log("reload", response.data);
          setPackages(response.data);
          setIsLoading(false);
        }
      })
      .catch(function (error) {
        console.error("Error fetching post lists by pageId:", error);
        setIsLoading(false);
      });
  };

  const Feature = ({ label, value, isBoolean = false }) => {
    const iconMap = {
      "Auto reply limit": (
        <HiOutlineDocumentText className="w-4 h-4 mr-2 text-indigo-500" />
      ),
      "Negative feedback detection": value ? (
        <HiOutlineCheckCircle className="w-4 h-4 mr-2 text-green-500" />
      ) : (
        <HiOutlineXCircle className="w-4 h-4 mr-2 text-red-500" />
      ),
      "Time-limited AI response": (
        <HiOutlineDocumentText className="w-4 h-4 mr-2 text-indigo-500" />
      ),
      "Analytics Dashboard": value ? (
        <HiOutlineCheckCircle className="w-4 h-4 mr-2 text-green-500" />
      ) : (
        <HiOutlineXCircle className="w-4 h-4 mr-2 text-red-500" />
      ),
      "Page Connections": (
        <MdOutlinePages className="w-4 h-4 mr-2 text-indigo-500" />
      ),
      isReport: value ? (
        <HiOutlineCheckCircle className="w-4 h-4 mr-2 text-green-500" />
      ) : (
        <HiOutlineXCircle className="w-4 h-4 mr-2 text-red-500" />
      ),
      "Multi Admin": (
        <HiOutlineUserGroup className="w-4 h-4 mr-2 text-indigo-500" />
      ),
      "Multi Platform": (
        <HiOutlineDeviceMobile className="w-4 h-4 mr-2 text-indigo-500" />
      ),
    };

    return (
      <p className="flex items-center text-sm text-gray-700">
        {iconMap[label]}
        {label}:{" "}
        <span className="font-bold ml-1">
          {isBoolean ? (value ? "Yes" : "No") : value}
        </span>
      </p>
    );
  };

  // Pagination State and Logic
  const [currentPage, setCurrentPage] = useState(1); // Current page number
  const userPerPage = 6; // Number of posts to display per page
  const totalPages = Math.ceil(packages.length / userPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstPost = indexOfLastUser - userPerPage;
  const currentPosts = packages.slice(indexOfFirstPost, indexOfLastUser); // Posts for the current page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  const handlePayment = (packageId: String) => {
    const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/sslcommerz/initiate-payment`;
    axios({
      method: "post",
      url: url,
      data: { packageId },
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
        }
      })
      .catch(function (error) {
        console.error("Error initiating payment:", error);
        toast.error("Error initiating payment. Please try again.");
      });
  };
  return (
    <>
      <div className="p-4 sm:p-6 bg-white min-h-screen rounded-lg shadow-md">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Packages</h2>
        </div>
        {isLoading ? (
          <>
            <PackageSkeleton />
          </>
        ) : (
          <>
            {packages.length > 0 ? (
              <>
                <div className="flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1  lg:grid-cols-2  xl:grid-cols-3 gap-6 auto-rows-fr">
                    {currentPosts.map((pkg, index) => (
                      <div
                        key={index}
                        className="relative p-5 bg-white border rounded-xl shadow-lg transition-transform hover:scale-[1.02] overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center gap-3">
                            <p className="font-extrabold text-2xl text-gray-800">
                              {pkg.packageName}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">
                          {pkg.price} / month
                        </p>
                        <div className="mt-2 space-y-2">
                          <Feature
                            label="Auto reply limit"
                            value={pkg.noOfAutoReply}
                          />
                          <Feature
                            label="Negative feedback detection"
                            value={pkg.isNegativeFeedback}
                            isBoolean
                          />
                          <Feature
                            label="Time-limited AI response"
                            value={`${pkg.responseTime} sec`}
                          />
                          <Feature
                            label="Analytics Dashboard"
                            value={pkg.isAnalyticsDashboard}
                            isBoolean
                          />
                          <Feature
                            label="Page Connections"
                            value={pkg.maxPages}
                          />
                          <Feature
                            label="Report"
                            value={pkg.isReport}
                            isBoolean
                          />
                          <Feature
                            label="Multi Admin"
                            value={pkg.isMultiAdmin}
                            isBoolean
                          />
                          <Feature
                            label="Multi Platform"
                            value={pkg.isMultiPlatform}
                            isBoolean
                          />
                          <Feature
                            label="Package Type (Paid)"
                            value={pkg.packageType === "paid"}
                            isBoolean
                          />
                          <Feature
                            label="Duration (in days)"
                            value={pkg.duration}
                          />
                        </div>
                        <button
                          onClick={() => handlePayment(pkg._id)}
                          className="mx-auto block px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-lg rounded-xl shadow-lg hover:from-indigo-600 hover:to-blue-500 transition-all duration-300">
                          Payment
                        </button>
                      </div>
                    ))}
                  </div>
                  {/* Pagination Controls */}
                  <div className="flex justify-center mt-16 space-x-2 flex-wrap">
                    <button
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                        currentPage === 1
                          ? "opacity-50 cursor-not-allowed bg-gray-200"
                          : "hover:bg-blue-100 border-blue-400"
                      }`}>
                      Previous
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => goToPage(i + 1)}
                        className={`px-4 py-2 rounded-md border transition-colors ${
                          currentPage === i + 1
                            ? "bg-blue-600 text-white border-blue-600"
                            : "text-blue-600 hover:bg-blue-100 border-blue-400"
                        }`}>
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                        currentPage === totalPages
                          ? "opacity-50 cursor-not-allowed bg-gray-200"
                          : "hover:bg-blue-100 border-blue-400"
                      }`}>
                      Next
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="col-span-full text-center text-gray-500 p-8 bg-gray-100 rounded-xl">
                  <FaRegSadTear className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="font-semibold text-lg">No packages yet!</p>
                  <p className="text-sm">
                    Click "Create New Package" to add one.
                  </p>
                </div>
              </>
            )}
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
      </div>
    </>
  );
};

export default Packages;
