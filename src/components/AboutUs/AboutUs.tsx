"use client";

import { useState } from "react";

const AboutUs = () => {
  // State for mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // State for Firebase authentication
  const [auth, setAuth] = useState(null);
  const [db, setDb] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Dummy data for team members
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Alex+J.",
    },
    {
      name: "Maria Garcia",
      role: "Lead AI Engineer",
      imageUrl: "https://placehold.co/400x400/D4E6F1/000000?text=Maria+G.",
    },
    {
      name: "James Smith",
      role: "Head of Product",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=James+S.",
    },
    {
      name: "Linda Chen",
      role: "Marketing Director",
      imageUrl: "https://placehold.co/400x400/D4E6F1/000000?text=Linda+C.",
    },
  ];

  // Core values data
  const coreValues = [
    {
      title: "Innovation",
      description:
        "We constantly push the boundaries of AI to deliver cutting-edge solutions.",
      icon: "💡",
    },
    {
      title: "Customer-Centricity",
      description:
        "Our customers are at the heart of everything we do. Their success is our success.",
      icon: "🎯",
    },
    {
      title: "Integrity",
      description:
        "We operate with transparency and honesty in all our interactions.",
      icon: "🤝",
    },
    {
      title: "Efficiency",
      description:
        "We believe in creating tools that save time and resources, empowering businesses to thrive.",
      icon: "⚡️",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Hero Section */}
      <section className="gradient-bg-hero text-white py-24 md:py-32 text-center rounded-b-3xl shadow-xl">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            About Reply Master AI
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Pioneering the future of automated, intelligent, and efficient
            social media engagement.
          </p>
        </div>
      </section>

      {/* About Us Content */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Who We Are
            </h2>
            <p className="text-gray-600 mt-2">
              The story behind our passion for AI and social media.
            </p>
          </div>
          <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed">
            <p className="mb-6">
              Reply Master AI was born from a simple observation: businesses,
              creators, and influencers were spending countless hours managing
              their Facebook pages, often struggling to keep up with the
              constant stream of comments and messages. We saw a clear need for
              a smarter, more efficient solution.
            </p>
            <p>
              Founded in 2024, our team of dedicated AI experts, software
              engineers, and social media strategists came together to build a
              platform that doesn't just automate replies, but does so with
              intelligence, context, and a human-like touch. We're passionate
              about leveraging technology to empower our users, helping them
              build stronger communities and grow their brands online.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-blue-600 mb-4">
                Our Mission
              </h3>
              <p className="text-lg text-gray-700">
                To provide businesses of all sizes with powerful, intuitive, and
                affordable AI tools that revolutionize their social media
                management, fostering better engagement and driving growth.
              </p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-indigo-600 mb-4">
                Our Vision
              </h3>
              <p className="text-lg text-gray-700">
                To be the leading platform for AI-driven customer interaction,
                creating a world where every online conversation is seamless,
                productive, and meaningful.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our Core Values
            </h2>
            <p className="text-gray-600 mt-2">
              The principles that guide our work and culture.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="bg-white p-8 rounded-xl shadow-lg text-center transform hover:-translate-y-2 transition duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Meet the Team
            </h2>
            <p className="text-gray-600 mt-2">
              The minds behind Reply Master AI.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-40 h-40 rounded-full mx-auto mb-4 shadow-lg"
                />
                <h4 className="text-xl font-semibold text-gray-800">
                  {member.name}
                </h4>
                <p className="text-blue-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default AboutUs;
