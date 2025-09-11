"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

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

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [options]);

  return [ref, isVisible];
};

const TryDemo = () => {
  const [stepsRef, isStepsVisible] = useIntersectionObserver({
    threshold: 0.1,
  });

  const steps = [
    {
      title: "1. Add a Comment",
      description:
        "Click on Try Demo to be redirected to a Facebook page. Once there, find a post and write a comment.",
      imageUrl: "/post.png",
    },
    {
      title: "2. Refresh The Page",
      description:
        "After commenting, simply refresh the page to trigger the AI.",
      imageUrl: "https://placehold.co/600x400/EBF5FB/2E86C1?text=Hit+Refresh",
    },
    {
      title: "3. See The Magic Reply",
      description:
        "Our AI analyzes the comment and posts an instant, relevant reply.",
      imageUrl:
        "https://placehold.co/600x400/FEF9E7/F39C12?text=Automated+AI+Reply",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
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
            Try The Demo
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 mb-8">
            Follow the simple instructions below to see our AI in action.
          </p>
          <button
            onClick={() =>
              window.open(
                "https://www.facebook.com/profile.php?id=61578638883134",
                "_blank"
              )
            }
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-100 transform hover:scale-105 transition duration-300 shadow-lg"
          >
            Try Now
          </button>
        </div>
      </section>

      {/* How It's Works Section */}
      <section
        ref={stepsRef}
        className={`py-20 transition-all duration-1000 ease-in-out ${
          isStepsVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">How It Works</h2>
          <p className="text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
            It’s as easy as 1, 2, 3. See how our AI automates replies in
            real-time.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
            {steps.map((step, index) => (
              <>
                <div
                  key={step.title}
                  className="flex-1 bg-white p-6 rounded-xl shadow-lg w-full transform transition-transform duration-300 hover:scale-105"
                >
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <img
                    src={step.imageUrl}
                    alt={step.title}
                    className="rounded-lg shadow-md w-full"
                  />
                </div>
                {index < steps.length - 1 && (
                  <div className="text-5xl font-light text-blue-400 my-4 md:my-0 transform md:rotate-0 rotate-90 animate-pulse">
                    →
                  </div>
                )}
              </>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TryDemo;
