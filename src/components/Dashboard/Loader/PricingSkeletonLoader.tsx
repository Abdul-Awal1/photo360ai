"use client";

import React from "react";

const PricingSkeletonLoader = () => {
  return (
    <div className="container mx-auto text-center animate-pulse">
      {/* Title */}
      <div className="h-8 w-2/3 mx-auto bg-gray-300 rounded mb-4"></div>
      <div className="h-4 w-1/2 mx-auto bg-gray-200 rounded mb-12"></div>

      {/* 11.11 Offer Banner Skeleton */}
      {/* <div className="mx-auto max-w-6xl relative overflow-hidden bg-purple-200 rounded-2xl shadow-2xl p-8 mb-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 bg-purple-300 rounded-full"></div>
            <div className="space-y-3">
              <div className="h-5 w-56 bg-purple-300 rounded"></div>
              <div className="h-4 w-44 bg-purple-300 rounded"></div>
              <div className="h-4 w-40 bg-purple-300 rounded"></div>
            </div>
          </div>
          <div className="w-48 h-12 bg-purple-300 rounded mx-auto md:mx-0"></div>
        </div>
      </div> */}

      {/* Toggle Buttons */}
      <div className="flex justify-center mb-10">
        <div className="bg-gray-100 rounded-full p-1 flex space-x-1 shadow-md border border-gray-200">
          <div className="px-6 py-2 rounded-full bg-gray-300 w-28 h-8"></div>
          <div className="px-6 py-2 rounded-full bg-gray-200 w-28 h-8"></div>
        </div>
      </div>

      {/* Pricing Cards Skeleton */}
      <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
        {[1, 2, 3].map((_, index) => (
          <div
            key={index}
            className="relative flex flex-col rounded-xl shadow-lg border border-gray-200 bg-white p-6 lg:p-8 w-full max-w-sm"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {/* Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-yellow-200 w-24 h-6 rounded-full"></div>

            {/* Plan Name */}
            <div className="h-6 w-32 bg-gray-300 rounded mb-3 mx-auto"></div>

            {/* Description */}
            <div className="h-4 w-48 bg-gray-200 rounded mb-6 mx-auto"></div>

            {/* Price */}
            <div className="flex justify-center items-center mb-6 space-x-2">
              <div className="h-8 w-16 bg-gray-200 rounded"></div>
              <div className="h-10 w-20 bg-gray-300 rounded"></div>
              <div className="h-5 w-16 bg-green-100 rounded"></div>
            </div>

            {/* Auto Reply Section */}
            <div className="h-5 w-40 bg-gray-200 rounded mb-6 mx-auto"></div>

            {/* Features */}
            <ul className="text-left space-y-3 mb-8 text-sm">
              {[1, 2, 3, 4].map((fIndex) => (
                <li key={fIndex} className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                  <div className="h-3 w-3/4 bg-gray-200 rounded"></div>
                </li>
              ))}
            </ul>

            {/* Button */}
            <div className="w-full h-10 bg-blue-200 rounded-lg"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingSkeletonLoader;
