import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
   const handleChangeTerms = () => {
    window.open("/terms", "_blank");
  };
  const handleChangePrivacyPolicy = () => {
    window.open("/privacy", "_blank");
  };
  return (
    <footer className="bg-gray-800 text-white py-8 text-center">
      <div className="container mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Reply Mate AI. All rights reserved.</p>
        <div className="flex justify-center space-x-6 mt-4">
          <span className="text-gray-400 hover:text-white transition duration-300 cursor-pointer"
           onClick={(e) => {
                              e.stopPropagation();
                              handleChangePrivacyPolicy();
                            }}>
            Privacy Policy
          </span>
          <span className="text-gray-400 hover:text-white transition duration-300 cursor-pointer"
            onClick={(e) => {
                              e.stopPropagation();
                              handleChangeTerms();
                            }}>
            Terms of Service
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
