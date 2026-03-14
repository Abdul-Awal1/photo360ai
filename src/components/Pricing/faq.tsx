"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import React from "react";

const PlusIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

const MinusIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
  </svg>
);

const faqData = [
  {
    id: "item-1",
    question: "What's included in the Free Plan?",
    answer:
      "You get essential tools plus 100MB of storage, which resets every 14 days. No payment required.",
  },
  {
    id: "item-2",
    question: "Can I upgrade my storage anytime?",
    answer:
      "Yes, you can upgrade your storage plan at any time from your account settings. Changes take effect immediately.",
  },
  {
    id: "item-3",
    question: "What happens when my storage resets?",
    answer:
      "When your storage resets, your oldest files will be archived or deleted depending on your settings to free up space.",
  },
  {
    id: "item-4",
    question: "Do paid plans renew automatically?",
    answer:
      "Yes, paid plans renew automatically at the end of your billing cycle unless you cancel beforehand.",
  },
  {
    id: "item-5",
    question: "Are my photos safe on Photo360?",
    answer:
      "Absolutely. We use enterprise-grade encryption to ensure your photos are strictly private and secure.",
  },
];

const Faq: React.FC = () => {
  return (
    <section className="flex flex-col items-center gap-12 pt-16 pb-24 px-4 w-full">
      <div className="flex flex-col max-w-[720px] items-center gap-10 w-full">
        <header className="flex flex-col items-center gap-2 w-full">
          <h1 className="w-full [font-family:'Urbanist',Helvetica] font-black text-zinc-900 text-[32px] md:text-[40px] text-center tracking-[0] leading-[normal]">
            FREQUENTLY ASKED QUESTIONS
          </h1>

          <p className="w-full [font-family:'Poppins',Helvetica] font-medium text-zinc-600 text-sm text-center tracking-[0] leading-[21px]">
            Quick answers to common questions
          </p>
        </header>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          className="flex flex-col items-start gap-4 w-full"
        >
          {faqData.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="group w-full border border-gray-200 rounded-[20px] overflow-hidden bg-white data-[state=open]:bg-gray-50/50 transition-colors duration-200"
            >
              <AccordionTrigger className="flex w-full items-start justify-between gap-4 p-5 md:p-6 hover:no-underline [&[data-state=open]>div>svg]:rotate-180 transition-all">
                <div className="flex flex-col items-start text-left pt-2">
                  <h3 className="[font-family:'Urbanist',Helvetica] font-bold text-zinc-900 text-lg md:text-xl tracking-[0] leading-tight">
                    {faq.question}
                  </h3>
                </div>

                <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl border border-gray-200 bg-white shadow-sm transition-colors">
                  <PlusIcon className="w-5 h-5 text-zinc-900 block group-data-[state=open]:hidden" />
                  <MinusIcon className="w-5 h-5 text-zinc-900 hidden group-data-[state=open]:block" />
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-5 md:px-6 pb-6 pt-0">
                <div className="pr-12">
                  <p className="[font-family:'Urbanist',Helvetica] font-medium text-zinc-500 text-base tracking-[0] leading-relaxed">
                    {faq.answer || "Answer coming soon..."}
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Faq;
