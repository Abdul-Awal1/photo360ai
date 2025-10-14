"use client";
import React from "react";

interface PurchasePageProps {
  setCurrentPage: (page: string) => void;
}
const PurchasePage: React.FC<PurchasePageProps> = ({ setCurrentPage }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Redirecting to payment gateway...");
    // Here you would typically handle form data and redirect
    setCurrentPage("home"); // Go back home after mock submission
  };

  return (
    <main>
      <section className="py-20 pt-32 hero-bg min-h-screen flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-md mx-auto bg-white p-8 md:p-12 rounded-lg shadow-lg border border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
              Account Information
            </h1>
            <p className="text-gray-600 text-center mb-8">
              Enter your details to proceed to payment.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="mb-8">
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Reply Master AI Account Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="cta-button font-bold py-3 px-10 rounded-lg text-lg w-full"
                >
                  Submit & Proceed
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
export default PurchasePage;
