"use client";
import { Copy } from "lucide-react";
import React, { useState } from "react";
const ReferralLinkCard: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://replymaster.ai/?ref=john123";

  const handleCopy = () => {
    document.execCommand("copy", false, referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="font-bold text-lg text-slate-800 mb-4">
        Your Referral Link
      </h3>
      <div className="flex items-center bg-slate-100 p-3 rounded-lg border border-slate-200">
        <input
          type="text"
          readOnly
          value={referralLink}
          className="text-slate-700 font-mono text-sm bg-transparent w-full outline-none"
        />
        <button
          onClick={handleCopy}
          className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center"
        >
          <Copy size={16} className="mr-2" />
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
};
export default ReferralLinkCard;
