"use client";

import { useEffect, useRef, useState } from "react";

// Intersection Observer Hook
const useIntersectionObserver = (options) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [options]);

  return [ref, isVisible];
};

const AboutUs = () => {
  const [aboutRef, isAboutVisible] = useIntersectionObserver({
    threshold: 0.1,
  });
  const [missionRef, isMissionVisible] = useIntersectionObserver({
    threshold: 0.1,
  });
  const [valuesRef, isValuesVisible] = useIntersectionObserver({
    threshold: 0.1,
  });
  const [teamRef, isTeamVisible] = useIntersectionObserver({ threshold: 0.1 });

  const teamMembers = [
    {
      name: "Md. Nayeem Sagor",
      role: "Senior Developer",
      imageUrl: "https://placehold.co/400x400/D4E6F1/000000?text=Sagor",
    },
    {
      name: "Marziah Khanam",
      role: "Senior Developer",
      imageUrl: "https://placehold.co/400x400/D4E6F1/000000?text=Marzia",
    },
    {
      name: "Md Abdul Awal",
      role: "Junior Developer",
      imageUrl: "https://placehold.co/400x400/D4E6F1/000000?text=Awal",
    },
    {
      name: "Sayem Biswas",
      role: "AI Engineer",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Sayem",
    },
  ];

  const coreValues = [
    {
      title: "Innovation",
      description: "We constantly push boundaries of AI.",
      icon: "💡",
    },
    {
      title: "Customer-Centricity",
      description: "Our customers' success is our success.",
      icon: "🎯",
    },
    {
      title: "Integrity",
      description: "We operate with transparency and honesty.",
      icon: "🤝",
    },
    {
      title: "Efficiency",
      description: "We build tools that save time and empower users.",
      icon: "⚡️",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-inter">
      {/* Hero */}
      <section className="gradient-bg-hero text-white py-24 md:py-32 text-center shadow-xl rounded-b-3xl">
        <div className="container mx-auto px-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            About Reply Master AI
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Pioneering the future of automated, intelligent, and efficient
            social media engagement.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section
        ref={aboutRef}
        className="py-20 transition-all duration-1000 ease-out"
        style={{
          opacity: isAboutVisible ? 1 : 0,
          transform: isAboutVisible ? "translateY(0)" : "translateY(20px)",
        }}
      >
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
          <p className="text-gray-600 mb-6">
            Reply Master AI was born from a simple observation: businesses,
            creators, and influencers were spending countless hours manually
            managing their Facebook pages.
          </p>
          <p className="text-gray-600">
            Founded in 2025, our team of dedicated AI experts, engineers, and
            strategists came together to create a platform that replies with
            intelligence and a human touch.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section
        ref={missionRef}
        className="py-20 bg-white transition-all duration-1000"
        style={{
          opacity: isMissionVisible ? 1 : 0,
          transform: isMissionVisible ? "none" : "translateY(20px)",
        }}
      >
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-blue-600 mb-4">
              Our Mission
            </h3>
            <p className="text-lg text-gray-700">
              To provide powerful, intuitive, and affordable AI tools that
              revolutionize social media management and engagement.
            </p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-indigo-600 mb-4">
              Our Vision
            </h3>
            <p className="text-lg text-gray-700">
              To be the leading platform for AI-driven customer interaction
              where every online conversation is meaningful.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        ref={valuesRef}
        className="py-20 bg-gray-50 transition-all duration-1000"
        style={{
          opacity: isValuesVisible ? 1 : 0,
          transform: isValuesVisible ? "none" : "scale(0.95)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Core Values</h2>
          <p className="text-gray-600 mb-12">
            The principles that guide our work and culture.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, i) => (
              <div
                key={value.title}
                className="bg-white p-6 rounded-xl shadow-lg transform hover:-translate-y-2 transition duration-300"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-4xl mb-3">{value.icon}</div>
                <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        ref={teamRef}
        className="py-20 bg-white transition-all duration-1000"
        style={{
          opacity: isTeamVisible ? 1 : 0,
          transform: isTeamVisible ? "none" : "translateY(40px)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Meet the Team</h2>
          <p className="text-gray-600 mb-12">
            The minds behind Reply Master AI.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {teamMembers.map((member, i) => (
              <div
                key={member.name}
                className="transform transition duration-500 hover:scale-105"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full shadow-md mb-4 object-cover border-4 border-blue-100"
                />
                <h4 className="text-xl font-semibold">{member.name}</h4>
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
