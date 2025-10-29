"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import React, { useState } from "react";

const FaqSection: React.FC = () => {
  const faqs = [
    {
      q: "Do I need to be a Reply Master AI user to become an affiliate?",
      a: "No. You can promote Reply Master AI even if you’re not a customer. But using it yourself may help with authenticity in promotion.",
    },
    {
      q: "How long is the referral link valid?",
      a: "We use a 60-day cookie — meaning if someone signs up within that period after clicking your link, you still get credit.",
    },
    {
      q: "Can I promote via paid ads?",
      a: "Yes, with restrictions. You may not bid on the “Reply Master AI” trademark or use misleading claims. Check our affiliate policy for full rules.",
    },
    {
      q: "What happens if my referral cancels?",
      a: "You will lose recurring commission. If they reactivate within a grace period (e.g. 90 days), commission may resume.",
    },
    {
      q: "Can I refer multiple pages or businesses?",
      a: "Yes. Each referral is treated separately. You’ll earn commission for each valid customer signup.",
    },
  ];

  // Explicitly type state as number | null
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Explicitly type parameter
  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index: number) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-slate-200"
            >
              <button
                className="w-full flex justify-between items-center text-left p-5 font-semibold text-slate-800"
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.q}</span>
                {openIndex === index ? <ChevronUp /> : <ChevronDown />}
              </button>
              {openIndex === index && (
                <div className="p-5 pt-0 text-slate-600">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
