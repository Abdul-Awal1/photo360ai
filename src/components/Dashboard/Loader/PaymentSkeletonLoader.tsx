"use client";

import React from "react";

const PaymentSkeletonLoader = () => {
  return (
    <div className="gradient-bg text-white">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white border-opacity-20 animate-pulse">
            {/* Title */}
            <div className="h-8 w-2/3 mx-auto bg-white/30 rounded mb-4"></div>
            <div className="h-4 w-1/2 mx-auto bg-white/20 rounded mb-10"></div>

            {/* Selected Plan */}
            <div className="bg-white bg-opacity-20 p-6 mb-8 text-center rounded-xl max-w-md mx-auto">
              <div className="h-5 w-1/2 mx-auto bg-white/30 rounded mb-3"></div>
              <div className="h-8 w-3/4 mx-auto bg-white/40 rounded mb-3"></div>
              <div className="h-6 w-1/2 mx-auto bg-white/25 rounded mb-5"></div>

              <div className="space-y-3 sm:ml-14 mt-6">
                {[1, 2, 3, 4].map((_, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-white/30 rounded-full mt-1"></div>
                    <div className="h-4 w-3/4 bg-white/25 rounded"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="h-6 w-1/3 mx-auto bg-white/30 rounded mb-8"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((_, index) => (
                <div
                  key={index}
                  className="bg-white text-gray-800 rounded-lg p-6 text-center transition-all duration-300 bg-opacity-20"
                >
                  <div className="h-10 w-24 mx-auto bg-white/40 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSkeletonLoader;
