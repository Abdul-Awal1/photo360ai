import { ExternalLink } from "lucide-react";
import React, { useState } from "react";
const ResourcesCard: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="font-bold text-lg text-slate-800 mb-4">
        Marketing Resources
      </h3>
      <p className="text-slate-600 text-sm mb-4">
        Get access to banners, email templates, and more to help you promote.
      </p>
      <button className="w-full bg-blue-100 text-blue-700 font-semibold py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center">
        Access Resources <ExternalLink size={16} className="ml-2" />
      </button>
    </div>
  );
};
export default ResourcesCard;
