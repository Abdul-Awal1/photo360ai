"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  HiPlus,
  HiOutlineArchive,
  HiOutlineDocumentText,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineUserGroup,
  HiOutlineDeviceMobile,
  HiX,
  HiOutlinePencil,
  HiOutlineDotsVertical,
  HiOutlineInformationCircle,
  HiSwitchHorizontal,
} from "react-icons/hi";
import { FaRegSadTear } from "react-icons/fa";
import { MdDeleteOutline, MdOutlinePages } from "react-icons/md";
import axios from "axios";
import PackageSkeleton from "@/components/Dashboard/Loader/PackageSkeleton";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiMoreVertical } from "react-icons/fi";

const Packages = () => {
  const [open, setOpen] = useState(false);
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [yearlyDiscount, setYearlyDiscount] = useState<any[]>([]);
  const [newDiscount, setNewDiscount] = useState<number | "">(0);
  const [discountId, setDiscountId] = useState<string>("");
  const [showMenu, setShowMenu] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const [formData, setFormData] = useState({
    packageName: "",
    price: 0.0,
    noOfAutoReply: "",
    responseTime: "",
    isNegativeFeedback: false,
    isAnalyticsDashboard: false,
    isReport: false,
    isMultiAdmin: false,
    isMultiPlatform: false,
    packageType: false,
    maxPages: "",
    duration: 0,
    isDiscountActive: false,
    discountPercentage: 0,
    discountAmount: 0,
    isDiscountActiveForMonthlyPackage: false,
  });
  useEffect(() => {
    getAllPackages();
    getAllDiscounts();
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

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    setFormData((prev) => {
      if (type === "checkbox") {
        // Reset price and discount if package type becomes free
        if (name === "packageType" && !checked) {
          return {
            ...prev,
            packageType: checked,
            price: 0,
            isDiscountActive: false,
            discountPercentage: 0,
            discountAmount: 0,
          };
        }

        // Reset discount if checkbox turned off
        if (name === "isDiscountActive" && !checked) {
          return {
            ...prev,
            isDiscountActive: false,
            discountPercentage: 0,
            discountAmount: 0,
          };
        }

        return {
          ...prev,
          [name]: checked,
        };
      } else {
        // Prevent changing price if package is free
        if (name === "price" && !prev.packageType) return prev;

        const newState = {
          ...prev,
          [name]: value,
        };

        // Auto-calculate discountAmount if discount is active
        if (
          newState.isDiscountActive &&
          newState.price &&
          newState.discountPercentage
        ) {
          newState.discountAmount =
            (Number(newState.price) * Number(newState.discountPercentage)) /
            100;
        } else {
          newState.discountAmount = 0;
        }

        return newState;
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingPackage) await handleUpdatePackage(e);
    else await handleCreatePackage(e);
  };
  const handleCreatePackage = async (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      noOfAutoReply: Number(formData.noOfAutoReply) || 0,
      responseTime: Number(formData.responseTime) || 0,
      maxPages: Number(formData.maxPages) || 0,
      price: Number(formData.price) || 0,
      duration: Number(formData.duration) || 0,
      packageType: formData.packageType ? "paid" : "free",
      isDiscountActive: formData.isDiscountActive,
      discountPercentage: Number(formData.discountPercentage) || 0,
      discountAmount: Number(formData.discountAmount) || 0,
      isDiscountActiveForMonthlyPackage:
        formData.isDiscountActiveForMonthlyPackage,
    };

    if (!formData.packageType) {
      data.isDiscountActive = false;
      data.discountPercentage = 0;
      data.discountAmount = 0;
    }
    const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/subscription-plans/create-package`;

    try {
      const response = await axios.post(
        url,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        } // correct placement
      );
      if (response.status === 200) {
        // console.log("reload", response.data);
        getAllPackages();
        toast.success(`Package Created Successfully!`);
      }
    } catch (error) {
      console.error("Error fetching post lists by pageId:", error);
      toast.error("Failed to Create package");
    }
    setFormData({
      packageName: "",
      price: 0.0,
      noOfAutoReply: "",
      responseTime: "",
      isNegativeFeedback: false,
      isAnalyticsDashboard: false,
      isReport: false,
      isMultiAdmin: false,
      isMultiPlatform: false,
      packageType: false,
      maxPages: "",
      duration: 0,
      isDiscountActive: false,
      discountPercentage: 0,
      discountAmount: 0,
      isDiscountActiveForMonthlyPackage: false,
    });
    setOpen(false);
  };

  const getBadgeColor = (name: string) => {
    switch (name) {
      case "Starter":
        return "bg-green-100 text-green-700";
      case "Pro":
        return "bg-yellow-100 text-yellow-700";
      case "Enterprise":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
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

  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingPackage, setEditingPackage] = useState(null);

  const handleOpenEditModal = (pkg) => {
    setEditingPackage(pkg);
    setFormData({ ...pkg, packageType: pkg.packageType === "paid" });
    setOpen(true);
    setOpenMenuId(null);
  };

  const handleUpdatePackage = async (e) => {
    if (!editingPackage) return;

    const data = {
      id: editingPackage._id,
      packageName: formData.packageName,
      price: Number(formData.price),
      // packageType: formData.packageType ? "paid" : "free",
      noOfAutoReply: Number(formData.noOfAutoReply),
      responseTime: Number(formData.responseTime),
      maxPages: Number(formData.maxPages),
      duration: Number(formData.duration),
      isNegativeFeedback: !!formData.isNegativeFeedback,
      isAnalyticsDashboard: !!formData.isAnalyticsDashboard,
      isReport: !!formData.isReport,
      isMultiAdmin: !!formData.isMultiAdmin,
      isMultiPlatform: !!formData.isMultiPlatform,
      isDiscountActive: formData.isDiscountActive,
      discountPercentage: Number(formData.discountPercentage) || 0,
      discountAmount: Number(formData.discountAmount) || 0,
      isDiscountActiveForMonthlyPackage:
        formData.isDiscountActiveForMonthlyPackage,
    };

    try {
      const url = new URL(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/subscription-plans/update-package-by-id`
      );

      const response = await fetch(url.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        console.error("Server response:", errorBody);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      // console.log("Package updated:", result);

      getAllPackages();
      toast.success(
        `${editingPackage?.packageName} Package Updated Successfully!`
      );
    } catch (error) {
      console.error("Error updating package:", error);
      toast.error(
        `Failed to update ${editingPackage?.packageName || "package"}`
      );
    } finally {
      setOpen(false);
      setEditingPackage(null);
    }
  };

  // hide drop down menu when click out side start
  const menuRef = useRef(null);
  const menuRef1 = useRef(null);

  // const menuRef1 = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
      if (menuRef1.current && !menuRef1.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // dispose
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuRef]);
  const initialFormData = {
    packageName: "",
    price: 0,
    noOfAutoReply: "",
    responseTime: "",
    isNegativeFeedback: false,
    isAnalyticsDashboard: false,
    isReport: false,
    isMultiAdmin: false,
    isMultiPlatform: false,
    packageType: false,
    maxPages: "",
    duration: 0,
  };

  const handleChangeStatus = async (pkg) => {
    setOpenMenuId(null);
    try {
      const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/subscription-plans/change-status-by-id`;

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id: pkg._id }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        console.error("Server response:", errorBody);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      toast.success(result.message);

      // Update the status locally without reloading all packages
      setPackages((prev) =>
        prev.map((p) =>
          p._id === pkg._id ? { ...p, isActive: !p.isActive } : p
        )
      );
    } catch (error) {
      console.error("Error changing status:", error);
      toast.error("Failed to change status");
    }
  };

  // ----------------Calculation start ----------------
  const [openCostPopup, setOpenCostPopup] = useState(false);
  const [comments, setComments] = useState<number>(5000); // default monthly comments
  const [planType, setPlanType] = useState("monthly");
  const [packagePrice, setPackagePrice] = useState(13); // default monthly price

  const handleCommentsChange = (value: number) => {
    if (value < 0) {
      setComments(0);
    } else {
      setComments(value);
    }
  };

  const handlePriceChange = (value: number) => {
    if (value < 0) {
      setPackagePrice(0);
    } else {
      setPackagePrice(value);
    }
  };

  // ✅=New function for switching plan type
  const handlePlanTypeChange = (type: "monthly" | "yearly") => {
    if (type === "yearly" && planType === "monthly") {
      // Switching from monthly → yearly
      setComments((prev) => prev * 12);
      setPackagePrice((prev) => prev * 12);
    } else if (type === "monthly" && planType === "yearly") {
      // Switching from yearly → monthly
      setComments((prev) => Math.floor(prev / 12));
      setPackagePrice((prev) => Math.floor(prev / 12));
    }

    setPlanType(type);
  };

  const calculateCost = () => {
    const perCommentCost = 0.000589;
    let expectedCost = comments * perCommentCost;

    // extra charges based on expectedCost
    const developmentCost = expectedCost * 0.1;
    const administrativeCost = expectedCost * 0.1;
    const serviceCharge = expectedCost * 0.1;

    // final total cost = expected + all charges
    let totalCost =
      expectedCost + developmentCost + administrativeCost + serviceCharge;

    let discount = 0;

    // Apply a 10% discount if the plan is yearly
    if (planType === "yearly") {
      discount = totalCost * 0.1;
      totalCost -= discount;
    }

    // Profit and Profit Margin calculations
    const profit = packagePrice - totalCost;
    const profitMargin = (profit / packagePrice) * 100;

    let businessType = "N/A";
    if (comments > 0 && comments <= 500) {
      businessType = "Small Shop";
    } else if (comments > 500 && comments <= 2000) {
      businessType = "Medium Business";
    } else if (comments > 2000 && comments <= 10000) {
      businessType = "Large Business";
    } else if (comments > 10000) {
      businessType = "Enterprise";
    }

    return {
      businessType,
      comments,
      expectedCost: expectedCost.toFixed(2),
      developmentCost: developmentCost.toFixed(2),
      administrativeCost: administrativeCost.toFixed(2),
      serviceCharge: serviceCharge.toFixed(2),
      perCommentCost: perCommentCost.toFixed(6),
      totalCost: totalCost.toFixed(2),
      discount: discount.toFixed(2),
      profit: profit.toFixed(2),
      profitMargin: profitMargin.toFixed(2),
    };
  };

  const {
    perCommentCost,
    businessType,
    expectedCost,
    developmentCost,
    administrativeCost,
    serviceCharge,
    totalCost,
    discount,
    profit,
    profitMargin,
  } = calculateCost();
  // ------------------Calculation End-----------------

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
          setYearlyDiscount(active.discount);
          setDiscountId(active._id);
        }
      }
    } catch (err) {
      console.error("Error fetching discount:", err);
    }
  };
  // update discount API
  const updateDiscount = async () => {
    try {
      const url = `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/discount/update-discount`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          discountId,
          discount: newDiscount,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setYearlyDiscount(data.data.discount);
        setShowPopup(false);
        toast.success("Discount updated successfully!");
      } else {
        toast.error(data.message || "Failed to update discount ");
      }
    } catch (err) {
      console.error("Error updating discount:", err);
      toast.error("Something went wrong! Please try again.");
    }
  };
  return (
    <>
      <div className="p-4 sm:p-6 bg-white min-h-screen rounded-lg shadow-md">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Manage Subscription Packages
          </h2>
        </div>
        {isLoading ? (
          <>
            <PackageSkeleton />
          </>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row justify-between items-center mb-5 gap-4">
              {/* Left: Title */}
              <h3 className="text-xl font-bold text-gray-800 flex items-center">
                <HiOutlineArchive className="w-6 h-6 mr-2 text-purple-500" />
                Existing Packages
              </h3>
              <div className="flex gap-3">
                {/* Yearly Discount Button with 3-dot */}
                <div className="relative">
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center justify-center gap-2 transition-transform hover:scale-105">
                    Yearly Discount {yearlyDiscount}%
                    <FiMoreVertical
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowMenu((prev) => !prev);
                      }}
                      className="ml-2 cursor-pointer"
                    />
                  </button>

                  {/* Dropdown */}
                  {showMenu && (
                    <div
                      ref={menuRef1}
                      className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md z-10"
                    >
                      <button
                        onClick={() => {
                          setShowPopup(true);
                          setNewDiscount(yearlyDiscount);
                          setShowMenu(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        Update Discount
                      </button>
                    </div>
                  )}
                </div>
                {/* <button
                  // onClick={() => setOpenCostPopup(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center justify-center gap-2 transition-transform hover:scale-105"
                >
                  Yearly Discount {yearlyDiscount}%
                </button> */}
                <button
                  onClick={() => setOpenCostPopup(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center justify-center gap-2 transition-transform hover:scale-105"
                >
                  Calculate Cost
                </button>
                {/* Right: Button */}
                <button
                  onClick={() => {
                    setOpen(true);
                    setEditingPackage(null);
                    setFormData(initialFormData);
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center justify-center gap-2 transition-transform hover:scale-105"
                >
                  <HiPlus className="w-5 h-5" />
                  Create New Package
                </button>
              </div>
              {/* Popup Modal */}
              {showPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
                  <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <h2 className="text-lg font-bold mb-4">Update Discount</h2>
                    <p className="mb-2">Current Discount : {yearlyDiscount}%</p>
                    <input
                      type="number"
                      value={newDiscount}
                      onChange={(e) =>
                        setNewDiscount(Number(e.target.value) || "")
                      }
                      className="border rounded-lg p-2 w-full mb-4"
                      min={0}
                      max={100}
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setShowPopup(false)}
                        className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={updateDiscount}
                        className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {openCostPopup && (
              <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center p-4">
                <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-gray-100 flex flex-col max-h-[90vh] overflow-y-auto relative p-6">
                  {/* Header */}
                  <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                      Estimate Your Cost
                    </h3>
                    <button
                      onClick={() => setOpenCostPopup(false)}
                      className="text-gray-400 hover:text-gray-600 transition"
                    >
                      <HiX className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Popup Content */}
                  <div className="space-y-4">
                    {/* Plan Type Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Plan Type
                      </label>
                      <div className="flex gap-4">
                        <button
                          onClick={() => handlePlanTypeChange("monthly")}
                          className={`px-4 py-2 rounded-md transition-colors ${
                            planType === "monthly"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          Monthly
                        </button>
                        <button
                          onClick={() => handlePlanTypeChange("yearly")}
                          className={`px-4 py-2 rounded-md transition-colors ${
                            planType === "yearly"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          Yearly (10% Off)
                        </button>
                      </div>
                    </div>

                    {/* Comments Input and Slider */}
                    <div className="mt-4">
                      <label
                        htmlFor="comments"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Comments per {planType === "monthly" ? "Month" : "Year"}
                      </label>
                      <input
                        type="number"
                        id="comments"
                        value={comments}
                        onChange={(e) =>
                          handleCommentsChange(
                            parseInt(e.target.value, 10) || 0
                          )
                        }
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        placeholder="e.g., 500"
                      />
                      <input
                        type="range"
                        min="0"
                        max={planType === "monthly" ? 100000 : 1000000}
                        step={planType === "monthly" ? 1000 : 10000}
                        value={comments}
                        onChange={(e) =>
                          handleCommentsChange(parseInt(e.target.value, 10))
                        }
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-4 accent-blue-600"
                      />
                    </div>

                    {/* Package Price Input */}
                    <div className="mt-4">
                      <label
                        htmlFor="packagePrice"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Package Price ($)
                      </label>
                      <input
                        type="number"
                        id="packagePrice"
                        value={packagePrice}
                        onChange={(e) =>
                          handlePriceChange(parseFloat(e.target.value) || 0)
                        }
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        placeholder="e.g., 13.00"
                      />
                    </div>

                    {/* Cost Table */}
                    <div className="overflow-x-auto pt-4">
                      <table className="w-full text-sm text-left text-gray-600">
                        <tbody>
                          <tr className="border-b">
                            <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                              Business Type
                            </th>
                            <td className="px-4 py-3 text-right">
                              {businessType}
                            </td>
                          </tr>
                          <tr className="border-b">
                            <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                              Comments
                            </th>
                            <td className="px-4 py-3 text-right">
                              {comments.toLocaleString()}
                            </td>
                          </tr>
                          <tr className="border-b">
                            <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                              Per Comment Cost
                            </th>
                            <td className="px-4 py-3 text-right">
                              ${perCommentCost}
                            </td>
                          </tr>
                          <tr className="border-b">
                            <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                              Expected Cost
                            </th>
                            <td className="px-4 py-3 text-right">
                              ${expectedCost}
                            </td>
                          </tr>
                          <tr className="border-b">
                            <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                              Development Cost (10%)
                            </th>
                            <td className="px-4 py-3 text-right">
                              ${developmentCost}
                            </td>
                          </tr>
                          <tr className="border-b">
                            <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                              Administrative Cost (10%)
                            </th>
                            <td className="px-4 py-3 text-right">
                              ${administrativeCost}
                            </td>
                          </tr>
                          <tr className="border-b">
                            <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                              Service Charge (10%)
                            </th>
                            <td className="px-4 py-3 text-right">
                              ${serviceCharge}
                            </td>
                          </tr>
                          {planType === "yearly" && (
                            <tr className="border-b">
                              <th className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap text-green-600">
                                Discount (10%)
                              </th>
                              <td className="px-4 py-3 text-right text-green-600">
                                -${discount}
                              </td>
                            </tr>
                          )}
                          <tr className="border-b">
                            <th className="px-4 py-3 font-bold text-gray-900 whitespace-nowrap text-base">
                              Total Estimated Cost
                            </th>
                            <td className="px-4 py-3 text-right font-bold text-gray-900 text-base">
                              ${totalCost}
                            </td>
                          </tr>
                          <tr className="border-b bg-green-50">
                            <th className="px-4 py-3 font-bold text-gray-900 whitespace-nowrap">
                              Profit
                            </th>
                            <td className="px-4 py-3 text-right font-bold text-gray-900">
                              ${profit}
                            </td>
                          </tr>
                          <tr className="bg-green-100">
                            <th className="px-4 py-4 font-bold text-gray-900 whitespace-nowrap">
                              Profit Margin
                            </th>
                            <td className="px-4 py-4 text-right font-bold text-gray-900">
                              {profitMargin}%
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {packages.length > 0 ? (
              <>
                <div className="flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1  lg:grid-cols-2  xl:grid-cols-3 gap-6 auto-rows-fr">
                    {currentPosts.map((pkg, index) => (
                      <div
                        key={index}
                        className="relative p-5 bg-white border rounded-xl shadow-lg transition-transform hover:scale-[1.02] overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center gap-3">
                            <p className="font-extrabold text-2xl text-gray-800">
                              {pkg.packageName}
                            </p>

                            {/* Status Badge */}
                            <span
                              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                pkg.isActive
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {pkg.isActive ? "Active" : "Deactive"}
                            </span>
                          </div>
                          {/* <span
                          className={`text-xs px-3 py-1 rounded-full font-semibold ${getBadgeColor(
                            pkg.packageName
                          )}`}
                        >
                          {pkg.packageName}
                        </span> */}
                          <div
                            ref={openMenuId === pkg._id ? menuRef : null}
                            className="relative"
                            // ref={openMenuId === pkg._id ? menuRef : null}
                          >
                            <button
                              onClick={() =>
                                setOpenMenuId(
                                  openMenuId === pkg._id ? null : pkg._id
                                )
                              }
                              className="p-1 rounded-full hover:bg-gray-200"
                            >
                              <HiOutlineDotsVertical />
                            </button>
                            {openMenuId === pkg._id && (
                              <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg z-20 border border-gray-200">
                                <button
                                  onClick={() => handleOpenEditModal(pkg)}
                                  className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 
                                          hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200
                                          rounded-t-xl"
                                >
                                  <HiOutlinePencil size={18} />
                                  <span className="ml-2">Edit</span>
                                </button>

                                <div className="border-t border-gray-200"></div>

                                <button
                                  onClick={() => handleChangeStatus(pkg)}
                                  className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 
                                          hover:bg-green-50 hover:text-green-600 transition-colors duration-200
                                          rounded-b-xl"
                                >
                                  <HiSwitchHorizontal size={18} />
                                  <span className="ml-2">Change Status</span>
                                </button>
                              </div>
                            )}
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
                          {/* <Feature
                            label="Discount Percentage"
                            value={pkg?.discountPercentage}
                          />
                          <Feature
                            label="Discount Amount"
                            value={pkg?.discountAmount}
                          />
                          <Feature
                            label="Discount Active"
                            value={pkg.isDiscountActive}
                            isBoolean
                          />
                          <Feature
                            label="Discount Active For Monthly"
                            value={pkg.isDiscountActiveForMonthlyPackage}
                            isBoolean
                          /> */}
                        </div>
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
                      }`}
                    >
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
                        }`}
                      >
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
                      }`}
                    >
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

        {/* Modal */}
        {open && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center p-4">
            <div
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-100 
                 flex flex-col max-h-[90vh] overflow-y-auto relative"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white z-10 p-6 sm:p-8 border-b border-gray-200">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
                  {editingPackage ? (
                    <>
                      <HiOutlinePencil className="w-6 h-6 text-blue-500" />
                      Update Package:{" "}
                      <span className="text-indigo-600">
                        {editingPackage.packageName}
                      </span>
                    </>
                  ) : (
                    <>
                      <HiPlus className="w-6 h-6 text-indigo-500" />
                      Create New Package
                    </>
                  )}
                </h3>

                {/* Close Button (Top Right) */}
                <button
                  onClick={() => {
                    setOpen(false);
                    setEditingPackage(null); // reset editing
                    setFormData(initialFormData);
                  }}
                  className="absolute top-8 right-4 text-gray-400 hover:text-gray-600 transition"
                >
                  <HiX className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <form className="space-y-5 p-6 sm:p-8" onSubmit={handleSubmit}>
                {/* Package Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Package Name
                  </label>
                  <input
                    name="packageName"
                    value={formData.packageName}
                    onChange={handleChange}
                    type="text"
                    required
                    placeholder="Gold Plan"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  />
                </div>

                {/* Package Type */}
                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm font-semibold text-gray-700">
                    Package Type (Paid)
                  </span>
                  <label
                    className={`relative inline-flex items-center ${
                      editingPackage ? "cursor-not-allowed" : "cursor-pointer"
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="packageType"
                      checked={formData.packageType}
                      onChange={handleChange}
                      disabled={!!editingPackage}
                      className="sr-only peer"
                    />
                    <div
                      className={`w-12 h-6 rounded-full transition-colors 
                    ${formData.packageType ? "bg-green-600" : "bg-gray-200"} 
                    after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                    after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all 
                    ${formData.packageType ? "after:translate-x-full" : ""} 
                    ${editingPackage ? "opacity-50" : ""}`}
                    />
                  </label>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price
                  </label>
                  <input
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    step="0.01"
                    required={formData.packageType}
                    placeholder="0.00"
                    disabled={!formData.packageType}
                    className={`w-full px-4 py-2 border border-gray-300 rounded-lg outline-none transition focus:ring-2 focus:ring-indigo-500 ${
                      !formData.packageType
                        ? "bg-gray-100 cursor-not-allowed"
                        : ""
                    }`}
                  />
                </div>

                {/* Auto reply */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Auto reply comments per user
                  </label>
                  <input
                    name="noOfAutoReply"
                    value={formData.noOfAutoReply}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>

                {/* Response time */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Limited AI response time (sec)
                  </label>
                  <input
                    name="responseTime"
                    value={formData.responseTime}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "isNegativeFeedback",
                    "isAnalyticsDashboard",
                    "isReport",
                    "isMultiAdmin",
                    "isMultiPlatform",
                  ].map((key) => (
                    <div
                      key={key}
                      className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                    >
                      <span className="text-sm font-semibold text-gray-700">
                        {key.replace(/([A-Z])/g, " $1")}
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name={key}
                          checked={formData[key]}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="w-12 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full" />
                      </label>
                    </div>
                  ))}
                </div>

                {/* Discount Section */}
                {/* <div className="space-y-4">
                  <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <span className="text-sm font-semibold text-gray-700">
                      Discount Active
                    </span>
                    <label
                      className={`relative inline-flex items-center ${
                        !formData.packageType
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer"
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="isDiscountActive"
                        checked={formData.isDiscountActive}
                        onChange={handleChange}
                        disabled={!formData.packageType}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-12 h-6 rounded-full transition-colors ${
                          formData.isDiscountActive
                            ? "bg-green-600"
                            : "bg-gray-200"
                        } after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all ${
                          formData.isDiscountActive
                            ? "after:translate-x-full"
                            : ""
                        } ${!formData.packageType ? "opacity-50" : ""}`}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Discount Percentage (%)
                    </label>
                    <input
                      name="discountPercentage"
                      value={formData.discountPercentage}
                      onChange={handleChange}
                      type="number"
                      min="0"
                      max="100"
                      placeholder="10"
                      disabled={
                        !formData.packageType || !formData.isDiscountActive
                      }
                      className={`w-full px-4 py-2 border border-gray-300 rounded-lg outline-none transition focus:ring-2 focus:ring-indigo-500 ${
                        !formData.packageType || !formData.isDiscountActive
                          ? "bg-gray-100 cursor-not-allowed"
                          : ""
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Discount Amount
                    </label>
                    <input
                      name="discountAmount"
                      value={formData.discountAmount}
                      onChange={handleChange} // optional, if you want manual override
                      type="number"
                      min="0"
                      placeholder="Auto-calculated"
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <span className="text-sm font-semibold text-gray-700">
                      Discount Active for Monthly Package
                    </span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="isDiscountActiveForMonthlyPackage"
                        checked={formData.isDiscountActiveForMonthlyPackage}
                        onChange={handleChange}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-12 h-6 rounded-full transition-colors ${
                          formData.isDiscountActiveForMonthlyPackage
                            ? "bg-green-600"
                            : "bg-gray-200"
                        } after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all ${
                          formData.isDiscountActiveForMonthlyPackage
                            ? "after:translate-x-full"
                            : ""
                        }`}
                      />
                    </label>
                  </div>
                </div> */}

                {/* Number of Pages */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Pages
                  </label>
                  <input
                    name="maxPages"
                    value={formData.maxPages}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    placeholder="5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Duration (in days)
                  </label>
                  <input
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    placeholder="30"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 sticky bottom-0 bg-white pb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setEditingPackage(null);
                      setFormData(initialFormData);
                    }}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-5 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-5 rounded-lg shadow-md transition"
                  >
                    {editingPackage ? "Update Package" : "Save Package"}
                  </button>
                </div>
              </form>
            </div>
          </div>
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

//   "use client";
//  import React, { useEffect, useState } from "react";

//  const Packages = () => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [newPackage, setNewPackage] = useState({
//         name: '',
//         pages: '',
//         replies: '',
//         negativeReply: false,
//     });
//     const [error, setError] = useState('');
//     const [packages, setPackages] = useState([
//     { id: 'pkg1',   name: 'Silver', pages: 10, replies: 50, negativeReply: true },
//     { id: 'pkg2', name: 'Gold', pages: 25, replies: 150, negativeReply: true },
//     { id: 'pkg3', name: 'Platinum', pages: 100, replies: 500, negativeReply: false },
//   ]);
//     const handleInputChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         setNewPackage(prev => ({
//             ...prev,
//             [name]: type === 'checkbox' ? checked : value
//         }));
//     };

//     const handleSave = () => {
//         if (!newPackage.name || !newPackage.pages || !newPackage.replies) {
//             setError('Package Name, No. of Pages, and No. of Replies are required.');
//             setTimeout(() => setError(''), 3000);
//             return;
//         }
//         setError('');
//         const newEntry = {
//             id: `pkg${Date.now()}`,
//             ...newPackage,
//             pages: parseInt(newPackage.pages, 10),
//             replies: parseInt(newPackage.replies, 10),
//         };
//         setPackages(prev => [newEntry, ...prev]);
//         setNewPackage({ name: '', pages: '', replies: '', negativeReply: false });
//         setIsModalOpen(false); // Close modal on save
//     };

//     const handleDelete = (idToDelete) => {
//         setPackages(prevPackages => prevPackages.filter(pkg => pkg.id !== idToDelete));
//     };

//     const getPackageColor = (name) => {
//         const lowerName = name.toLowerCase();
//         if (lowerName.includes('gold')) return 'from-amber-400 to-yellow-500';
//         if (lowerName.includes('silver')) return 'from-slate-400 to-gray-500';
//         if (lowerName.includes('platinum')) return 'from-cyan-300 to-blue-400';
//         return 'from-purple-500 to-indigo-600';
//     };

//     return (
//         <div className="p-6 bg-white rounded-lg shadow-md">
//             <div className="flex justify-between items-center mb-8">
//                 <h2 className="text-2xl font-bold text-gray-800">Manage Subscription Packages</h2>
//                 <button
//                     onClick={() => setIsModalOpen(true)}
//                     className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center transition-transform transform hover:scale-105"
//                 >
//                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
//                     Create New Package
//                 </button>
//             </div>

//             {/* List of existing packages */}
//             <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center">
//                 <svg className="w-6 h-6 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
//                 Existing Packages
//             </h3>
//              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {packages.length > 0 ? packages.map(pkg => (
//                     <div key={pkg.id} className="relative p-5 bg-white border rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out overflow-hidden">
//                         <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${getPackageColor(pkg.name)}`}></div>
//                         <button onClick={() => handleDelete(pkg.id)} className="absolute top-2 right-2 p-1.5 bg-gray-100 rounded-full text-gray-500 hover:bg-red-500 hover:text-white transition-colors duration-200">
//                                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
//                         </button>
//                         <p className="font-extrabold text-2xl text-gray-800 mt-2">{pkg.name}</p>
//                         <div className="text-sm text-gray-700 mt-4 space-y-2">
//                             <p className="flex items-center"><svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>Pages: <span className="font-bold ml-1">{pkg.pages}</span></p>
//                             <p className="flex items-center"><svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>Replies/Day: <span className="font-bold ml-1">{pkg.replies}</span></p>
//                             <p className="flex items-center">
//                                 {pkg.negativeReply ? <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> : <svg className="w-4 h-4 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
//                                 Negative Reply: <span className={`font-bold ml-1 ${pkg.negativeReply ? 'text-green-600' : 'text-red-600'}`}>{pkg.negativeReply ? 'Enabled' : 'Disabled'}</span>
//                             </p>
//                         </div>
//                     </div>
//                 )) : (
//                     <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center text-center text-gray-500 bg-gray-100 rounded-xl p-8">
//                         <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
//                         <p className="font-semibold text-lg">No packages yet!</p>
//                         <p className="text-sm">Click "Create New Package" to add one.</p>
//                     </div>
//                 )}
//             </div>

//             {/* Create Package Modal */}
//             {isModalOpen && (
//                 <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 transition-opacity duration-300">
//                     <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl transform scale-95 transition-transform duration-300 ease-out">
//                         <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//                             <svg className="w-6 h-6 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
//                             Create New Package
//                         </h3>
//                         <div className="space-y-4">
//                             <div>
//                                 <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Package Name</label>
//                                 <input type="text" name="name" id="name" value={newPackage.name} onChange={handleInputChange} placeholder="e.g., Gold, Platinum" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"/>
//                             </div>
//                             <div>
//                                 <label htmlFor="pages" className="block text-sm font-medium text-gray-700 mb-1">No. of Pages</label>
//                                 <input type="number" name="pages" id="pages" value={newPackage.pages} onChange={handleInputChange} placeholder="e.g., 25" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"/>
//                             </div>
//                             <div>
//                                 <label htmlFor="replies" className="block text-sm font-medium text-gray-700 mb-1">No. of Replies per Day</label>
//                                 <input type="number" name="replies" id="replies" value={newPackage.replies} onChange={handleInputChange} placeholder="e.g., 150" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"/>
//                             </div>
//                             <div className="flex items-center justify-between pt-2">
//                                 <span className="text-sm font-medium text-gray-700">Negative Comment Reply</span>
//                                 <label className="relative inline-flex items-center cursor-pointer">
//                                     <input type="checkbox" name="negativeReply" checked={newPackage.negativeReply} onChange={handleInputChange} className="sr-only peer" />
//                                     <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
//                                 </label>
//                             </div>
//                             <div className="pt-4">
//                                 {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
//                                 <div className="flex justify-end gap-4">
//                                      <button onClick={() => setIsModalOpen(false)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg">Cancel</button>
//                                      <button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg">Save Package</button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };
// export default Packages
