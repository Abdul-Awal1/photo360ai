// File: src/app/components/LandingPage/FAQsSection.tsx
"use client";

import React, { useState } from "react";
import FAQItem from "./FAQItem";

const FAQsSection: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqsData = [
    {
      question: "How does Reply Master AI ensure accurate responses?",
      answer:
        "Reply Master AI is powered by advanced technology and is trained on your specific business knowledge base, ensuring highly relevant and accurate replies. You can also fine-tune its response tone and content.",
    },
    {
      question: "Can I still manually reply to comments and messages?",
      answer:
        "Absolutely! Reply Master AI works alongside your team. You have full control and can always step in to reply manually or take over conversations at any time. Our system is designed for seamless human-AI collaboration.",
    },
    {
      question: "How does the negative feedback detection work?",
      answer:
        "Our AI uses sophisticated sentiment analysis to identify comments with negative tones or specific keywords you set. When detected, it sends real-time notifications to your designated admin(s) so you can address the issue promptly.",
    },
    {
      question: "What kind of analytics does the dashboard provide?",
      answer:
        "The dashboard provides insights into total comments and messages processed, AI reply rates, sentiment breakdown (positive, neutral, negative), and a detailed log of interactions. This helps you understand engagement trends and AI performance.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Yes! We offer a 7-day free trial with no credit card required. This allows you to experience the full power of Reply Master AI and see its impact on your Facebook page engagement firsthand.",
    },
  ];

  const handleToggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faqs" className="py-16 bg-white animate-on-scroll">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-4 text-left">
          {faqsData.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFAQ === index}
              onClick={() => handleToggleFAQ(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default FAQsSection;
