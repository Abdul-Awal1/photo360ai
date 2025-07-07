// File: src/app/components/LandingPage/FeaturesSection.tsx
import React from "react";
import {
  MessageSquare,
  AlertTriangle,
  Bell,
  Brain,
  BarChart2,
  Users,
} from "lucide-react";

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <MessageSquare size={48} className="text-blue-600 mb-4" />,
      title: "AI Auto-Reply for Comments & Inbox",
      description:
        "Our advanced AI instantly generates human-like, context-aware replies to every comment and message. Never miss a beat!",
    },
    {
      icon: <AlertTriangle size={48} className="text-red-600 mb-4" />,
      title: "Negative Comment Detection",
      description:
        "Powerful sentiment analysis identifies negative feedback, allowing for proactive reputation management.",
    },
    {
      icon: <Bell size={48} className="text-green-600 mb-4" />,
      title: "Real-Time Notifications to Admin",
      description:
        "Get instant alerts for critical comments or queries, ensuring you're always in the loop.",
    },
    {
      icon: <Brain size={48} className="text-purple-600 mb-4" />,
      title: "Smart Response Engine",
      description:
        "Powered by the latest AI, our engine provides intelligent, relevant, and natural responses.",
    },
    {
      icon: <BarChart2 size={48} className="text-yellow-600 mb-4" />,
      title: "Engagement Logs and Summary Reports",
      description:
        "Track AI activity, comment volume, and sentiment trends with comprehensive reports.",
    },
    {
      icon: <Users size={48} className="text-teal-600 mb-4" />,
      title: "Multi-Page and Multi-Admin Support",
      description:
        "Manage multiple Facebook pages and collaborate with your team seamlessly.",
    },
  ];

  return (
    <section id="features" className="py-16 bg-gray-50 animate-on-scroll">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Features That Make Engagement Effortless
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card flex flex-col items-center text-center animate-on-scroll-child group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="transition-transform duration-300 group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FeaturesSection;
