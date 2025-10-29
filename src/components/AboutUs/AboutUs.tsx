"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import FloatingChatbot from "../LandingPageVersiontwo/FloatingChatbot";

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
      role: "Software Engineer",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Sagor",
      description: "Bridges front-end, back-end, and AI",
    },
    {
      name: "Marziah Khanam",
      role: "Software Engineer",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Marziah",
      description: "Bridges front-end, back-end, and AI",
    },
    {
      name: "Md Abdul Awal",
      role: "Software Engineer",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Awal",
      description: "Bridges front-end, back-end, and AI",
    },
    {
      name: "Sayem Biswas",
      role: "AI Engineer",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Sayem",
      description: "Builds smart models with precision.",
    },
    {
      name: "Ninad Hossain",
      role: "Project Manager",
      description:
        "Keeps timelines tight, teams aligned, and product moving forward.",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Ninad",
    },
    {
      name: "Rajeeb Ahmad",
      role: "UI/UX Designer",
      description: "Crafts intuitive interfaces and seamless user experiences.",
      imageUrl: "https://placehold.co/400x400/A9CCE3/000000?text=Rajeeb",
    },
    {
      name: "Liakat Hossain",
      role: "Co-Founder & CEO",
      description: "Dreamed it. Built the team, and driving execution.",
      imageUrl:
        "https://placehold.co/400x400/A9CCE3/000000?text=Liakat Hossain",
    },
    {
      name: "SM Emdadul Islam",
      role: "Founder",
      description: "Mentor and Inspiration",
      imageUrl:
        "https://placehold.co/400x400/A9CCE3/000000?text=SM Emdadul Islam",
    },
  ];

  const coreValues = [
    {
      title: "Relentless Innovation",
      description:
        "We don’t just follow trends — we push the edge of what AI can do for communication.",
      icon: "💡",
    },
    {
      title: "User Obsession",
      description:
        "We listen closely, iterate fast, and build with creators and businesses at the center. ",
      icon: "🎯",
    },
    {
      title: "Radical Transparency",
      description:
        "We believe in being open — with our users, our data practices, and our team.",
      icon: "🤝",
    },
    {
      title: "Speed with Purpose",
      description:
        "We value speed, but never at the cost of quality or clarity. Efficiency is our superpower.",
      icon: "⚡️",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-inter">
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            {/* Reply Master AI */}
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-58 h-8"
            />
          </Link>
          <Link href="/" className="text-sm text-white hover:underline">
            Back to Home
          </Link>
        </div>
      </nav>
      {/* Hero */}
      <section className="gradient-bg-hero text-white py-24 md:py-32 text-center shadow-xl rounded-b-3xl">
        <div className="container mx-auto px-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            About Reply Master AI
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Automating conversations. Amplifying connection. At scale.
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
            Reply Master AI helps businesses, creators, and brands manage their
            Facebook pages with smart, real-time automation.
          </p>
          <p className="text-gray-600">
            Born from the simple insight that too much time was being spent
            replying manually, we set out to build a solution that’s fast,
            context-aware, and human-like. Founded in 2025, we’re a team of AI
            engineers, designers, and growth strategists rethinking how social
            media engagement should work — one intelligent reply at a time.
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
              Our Purpose
            </h3>
            <p className="text-lg text-gray-700">
              We’re building AI that simplifies human connection. Reply Master
              AI helps businesses engage faster, smarter, and more meaningfully
              — turning every message into an opportunity.
            </p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-indigo-600 mb-4">
              Our Ambition
            </h3>
            <p className="text-lg text-gray-700">
              To be the go-to platform for AI-driven customer engagement — where
              brands scale conversations without losing the human touch.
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
          <h2 className="text-4xl font-bold mb-6">How We Work</h2>
          <p className="text-gray-600 mb-12">
            These are the principles that shape our culture, our roadmap, and
            every product we ship:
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
      {/* <section
        ref={teamRef}
        className={`py-20 bg-white transition-all duration-1000 ease-in-out ${
          isTeamVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            The People Behind the Platform
          </h2>
          <p className="text-gray-600 mb-12 text-lg">
            A small team of builders, tinkerers, and AI thinkers — making social
            media smarter.
          </p>
          New Team Layout Container
          <div className="flex flex-col items-center gap-y-10">
            Row 1: 4 people
            <div className="grid w-full max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.slice(0, 4).map((member) => (
                <div
                  key={member.name}
                  className="transform transition duration-500 hover:scale-105"
                >
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-32 h-32 mx-auto rounded-full shadow-md mb-4 object-cover border-4 border-blue-100"
                  />
                  <h4 className="text-xl font-semibold">{member.name}</h4>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  {member.description && (
                    <p className="text-gray-500 text-sm mt-2 px-2">
                      {member.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
            Row 2: 2 people
            <div className="grid w-full max-w-xl grid-cols-1 gap-0 sm:grid-cols-2">
              {teamMembers.slice(4, 6).map((member) => (
                <div
                  key={member.name}
                  className="transform transition duration-500 hover:scale-105"
                >
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-32 h-32 mx-auto rounded-full shadow-md mb-4 object-cover border-4 border-blue-100"
                  />
                  <h4 className="text-xl font-semibold">{member.name}</h4>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  {member.description && (
                    <p className="text-gray-500 text-sm mt-2 px-2">
                      {member.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
            Row 3: 2 people
            <div className="grid w-full max-w-xl grid-cols-1 gap-0 sm:grid-cols-2">
              {teamMembers.slice(6, 8).map((member) => (
                <div
                  key={member.name}
                  className="transform transition duration-500 hover:scale-105"
                >
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-60 h-32 mx-auto rounded-full shadow-md mb-4 object-cover border-4 border-blue-100"
                  />
                  <h4 className="text-xl font-semibold">{member.name}</h4>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  {member.description && (
                    <p className="text-gray-500 text-sm mt-2 px-2">
                      {member.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}
      <FloatingChatbot />
    </div>
  );
};

export default AboutUs;
