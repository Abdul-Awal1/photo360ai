"use client";
import ProfileSkeleton from "@/components/Dashboard/Loader/ProfileSkeleton";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AccountManagement: React.FC = () => {
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [editableAccount, setEditableAccount] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [account, setAccount] = useState({});
  const [contactNumber, setContactNumber] = useState("");
  const [contactNumberError, setContactNumberError] = useState("");
  const ContactRef = useRef(null);
  // const [account, setAccount] = useState({
  //   name: "John Doe",
  //   email: "john.doe@example.com",
  //   phoneNumber: "+1-202-555-0104",
  //   memberSince: "2024-01-15T09:00:00Z",
  //   promotionalEmails: true,
  //   subscriptions: [
  //     {
  //       id: "sub1",
  //       name: "AI Basic Plan",
  //       status: "Active",
  //       price: 29.99,
  //       billingCycle: "Monthly",
  //       nextPayment: "2025-08-15",
  //     },
  //     {
  //       id: "sub2",
  //       name: "Advanced Analytics Add-on",
  //       status: "Active",
  //       price: 14.99,
  //       billingCycle: "Monthly",
  //       nextPayment: "2025-08-15",
  //     },
  //     {
  //       id: "sub3",
  //       name: "Priority Support",
  //       status: "Cancelled",
  //       price: 9.99,
  //       billingCycle: "Monthly",
  //       endDate: "2025-05-20",
  //     },
  //   ],
  // });

  const handleTogglePromotionalEmails = () => {
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/promotion/update-promotional-email`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify({ phoneNumber: contactNumber }), // body must be a JSON string
      }
    )
      .then((response) => {
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else if (data.status === 200) {
          // setIsLoading(false);

          toast.success(`Promotional emails updated successfully!`);
          getUserInfo();
        } else {
          toast.error(data.message);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        toast.error(error.message);
        getUserInfo();
        // console.error("Error:", error);
      });
  };

  const handleCancelSubscription = (subId) => {
    if (
      window.confirm(
        "Are you sure you want to cancel this subscription? This action cannot be undone."
      )
    ) {
      setAccount((prev) => ({
        ...prev,
        subscriptions: prev.subscriptions.map((sub) =>
          sub.id === subId
            ? {
                ...sub,
                status: "Cancelled",
                endDate: new Date().toISOString().split("T")[0],
              }
            : sub
        ),
      }));
      // In a real app, use a modal for confirmation.
      alert("Subscription has been cancelled.");
    }
  };

  const handleEditProfileClick = () => {
    // setEditableAccount({ ...account });
    setShowEditProfileModal(true);
  };
  const contactNumberPattern =
    /^\+?\d{1,3}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?/;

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
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else if (data.status === 200) {
          // setIsLoading(false);
          // setIsLoading(false);
          toast.success(`Phone number updated successfully!`);
          getUserInfo();
          setShowEditProfileModal(false);
        } else {
          toast.error(data.message);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        toast.error(error.message);
        // console.error("Error:", error);
      });
  };

  // IMPORTANT: Replace with your actual Google Maps API Key
  // const GOOGLE_MAPS_API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";
  // const mapSrc = `https://www.google.com/maps/embed/v1/place?key=${
  //   process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
  // }&q=${encodeURIComponent(account.address)}`;

  useEffect(() => {
    getUserInfo();
  }, []);

  const getUserInfo = async () => {
    // console.log("reload1", "test1");
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/users/getUserInfo`,
      {
        method: "GET",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify({ email: email }), // body must be a JSON string
      }
    )
      .then((response) => {
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("/auth/signin");
        } else {
          setIsLoading(false);
          console.log("reload", data);
          setAccount(data);
          setContactNumber(data?.user?.phoneNumber);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        // console.error("Error:", error);
      });
  };

  // Generic Modal Component
  const Modal = ({ isOpen, onClose, title, children, size = "max-w-lg" }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out">
        <div
          className={`bg-white p-6 rounded-lg shadow-xl w-full ${size} transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-modalshow`}
        >
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl leading-none p-1 rounded-full hover:bg-gray-200 transition-colors"
            >
              &times;
            </button>
          </div>
          <div>{children}</div>
        </div>
        <style>{`
        @keyframes modalshow {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-modalshow {
          animation: modalshow 0.3s forwards;
        }
      `}</style>
      </div>
    );
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Account Settings
      </h2>
      {isLoading ? (
        <>
          <ProfileSkeleton />
        </>
      ) : (
        <>
          {/* Profile Information Card */}
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-8">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Profile Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-gray-700">
                  <p>
                    <strong>Name:</strong> {account?.user?.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {account?.user?.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {account?.user?.phoneNumber}
                  </p>
                  <p>
                    <strong>Member Since:</strong>{" "}
                    {new Date(account?.user?.startDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <button
                onClick={handleEditProfileClick}
                className="bg-indigo-100 text-indigo-700 font-semibold py-2 px-4 rounded-lg hover:bg-indigo-200 transition duration-200"
              >
                Edit Phone
              </button>
            </div>
          </div>
          {/* Location & Notifications Grid */}
          {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"> */}
          <div className=" mb-8">
            {/* Location Card */}
            {/* <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Location</h3>
              {GOOGLE_MAPS_API_KEY === "YOUR_GOOGLE_MAPS_API_KEY" ? (
                <div className="h-64 flex items-center justify-center bg-gray-100 rounded-lg text-center text-gray-500 p-4">
                  <p>
                    Please replace "YOUR_GOOGLE_MAPS_API_KEY" in the code to
                    enable the map view.
                  </p>
                </div>
              ) : (
                <iframe
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={mapSrc}
                  className="rounded-lg"
                ></iframe>
              )}
            </div> */}

            {/* Notification Settings Card */}
            <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {/* Notification Settings */}
                Promotional Emails
              </h3>
              <div className="flex justify-between items-center">
                <div>
                  {/* <p className="font-medium text-gray-700">
                    Promotional Emails
                  </p> */}
                  <p className="text-sm text-gray-500">
                    Receive updates on new features, special offers, and tips.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={account?.promotion?.isActive}
                    onChange={handleTogglePromotionalEmails}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>
          {/* Subscriptions Section */}
          {/* <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Your Subscriptions
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Plan Name
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Billing Cycle
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Next Payment / End Date
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {account?.payments?.map((sub) => (
                    <tr key={sub.id} className="hover:bg-gray-50">
                      <td className="py-4 px-4 text-sm font-medium text-gray-900">
                        {sub.name}
                      </td>
                      <td className="py-4 px-4 text-sm">
                        <span
                          className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            sub.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {sub.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">
                        ${sub.price.toFixed(2)}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">
                        {sub.billingCycle}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">
                        {sub.status === "Active"
                          ? sub.nextPayment
                          : sub.endDate}
                      </td>
                      <td className="py-4 px-4 text-sm font-medium">
                    {sub.status === "Active" ? (
                      <>
                        <button
                          onClick={() =>
                            alert("Plan change functionality coming soon!")
                          }
                          className="text-indigo-600 hover:text-indigo-900 mr-4"
                        >
                          Change Plan
                        </button>
                        <button
                          onClick={() => handleCancelSubscription(sub.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <span className="text-gray-500">N/A</span>
                    )}
                  </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div> */}
        </>
      )}

      {/* Edit Profile Modal */}
      <Modal
        isOpen={showEditProfileModal}
        onClose={() => setShowEditProfileModal(false)}
        title="Edit Phone"
        size="max-w-xl"
      >
        <div className="space-y-4">
          {/* <div>
            <label
              htmlFor="editName"
              className="block text-sm font-medium text-gray-700"
            >
              Full Name:
            </label>
            <input
              type="text"
              id="editName"
              value={editableAccount.name}
              onChange={(e) =>
                setEditableAccount({
                  ...editableAccount,
                  name: e.target.value,
                })
              }
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <div>
            <label
              htmlFor="editEmail"
              className="block text-sm font-medium text-gray-700"
            >
              Email Address:
            </label>
            <input
              type="email"
              id="editEmail"
              value={editableAccount.email}
              onChange={(e) =>
                setEditableAccount({
                  ...editableAccount,
                  email: e.target.value,
                })
              }
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
            />
          </div> */}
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
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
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
                setShowEditProfileModal(false);
                setContactNumber(account?.user?.phoneNumber);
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
      </Modal>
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
  );
};
export default AccountManagement;
