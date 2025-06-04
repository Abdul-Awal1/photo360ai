// File: src/app/components/LandingPage/FAQItem.tsx
'use client'; 

import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div 
      className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:bg-gray-50 transition-all duration-300 cursor-pointer" 
      onClick={onClick}
    >
      <div className="flex justify-between items-center font-semibold text-gray-800">
        <span>{question}</span>
        <span>{isOpen ? <ChevronUp size={20} className="text-blue-600" /> : <ChevronDown size={20} className="text-gray-500"/>}</span>
      </div>
      <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
        <p className="text-sm text-gray-600">{answer}</p>
      </div>
    </div>
  );
};
export default FAQItem;
