// File: src/app/components/LandingPage/IntegrationsSection.tsx
import React from "react";
import {
  Facebook,
  Instagram,
  MessageSquare,
  MessageCircle as WhatsAppIcon,
  ShoppingCart,
  Brain,
  Zap,
  CheckCircle,
} from "lucide-react";

const IntegrationsSection: React.FC = () => {
  const integrations = [
    {
      name: "Facebook",
      icon: <Facebook size={40} />,
      status: "active",
      description: "Connect your primary fan page.",
      color: "text-blue-600",
      hoverRingColor: "group-hover:ring-blue-300",
      bgColor: "bg-blue-50",
    },
    {
      name: "Messenger",
      icon: <MessageSquare size={40} />,
      status: "soon",
      description: "Automate your direct messages.",
      color: "text-purple-600",
      hoverRingColor: "group-hover:ring-purple-300",
      bgColor: "bg-purple-50",
    },
    {
      name: "Instagram",
      icon: <Instagram size={40} />,
      status: "soon",
      description: "Manage comments & DMs.",
      color: "text-pink-500",
      hoverRingColor: "group-hover:ring-pink-300",
      bgColor: "bg-pink-50",
    },
    {
      name: "WhatsApp",
      icon: <WhatsAppIcon size={40} />,
      status: "soon",
      description: "Engage on WhatsApp.",
      color: "text-green-500",
      hoverRingColor: "group-hover:ring-green-300",
      bgColor: "bg-green-50",
    },
    {
      name: "Shopify",
      icon: <ShoppingCart size={40} />,
      status: "soon",
      description: "Sync product info for replies.",
      color: "text-lime-600",
      hoverRingColor: "group-hover:ring-lime-300",
      bgColor: "bg-lime-50",
    },
    {
      name: "Smart Response Engine",
      icon: <Brain size={40} />,
      status: "active",
      description: "Powered by the latest AI.",
      color: "text-slate-600",
      hoverRingColor: "group-hover:ring-slate-300",
      bgColor: "bg-slate-50",
    },
  ];

  return (
    <section id="integrations" className="py-16 bg-gray-100 animate-on-scroll">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Seamlessly Connect Your Workflow
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Reply Master AI integrates with the tools you already use, making your
          life easier.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {integrations.map((integration, index) => (
            <div
              key={integration.name}
              className={`
                bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center
                transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl
                border-2 ${
                  integration.status === "active"
                    ? "border-transparent hover:border-blue-500"
                    : "border-dashed border-gray-300 hover:border-yellow-500"
                }
                relative group animate-on-scroll-child
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {integration.status === "soon" && (
                <div className="absolute top-3 right-3 bg-yellow-400 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center space-x-1 shadow-md">
                  <Zap size={14} className="text-yellow-600" />
                  <span>Coming Soon</span>
                </div>
              )}
              <div
                className={`mb-5 p-4 rounded-full inline-flex items-center justify-center transition-all duration-300 ring-4 ring-transparent ${integration.hoverRingColor} ${integration.bgColor} group-hover:shadow-md`}
              >
                {React.cloneElement(integration.icon, {
                  className: `${integration.color} transition-colors duration-300 group-hover:scale-110`,
                })}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {integration.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4 h-12 flex items-center justify-center">
                {integration.description}
              </p>

              {integration.status === "active" ? (
                <div className="mt-auto flex items-center text-green-600 bg-green-100 px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                  <CheckCircle size={18} className="mr-2" />
                  Active
                </div>
              ) : (
                <div className="mt-auto text-gray-500 bg-gray-200 px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                  Planned
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default IntegrationsSection;
