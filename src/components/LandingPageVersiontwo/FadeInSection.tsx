"use client";
import React, { ReactNode } from "react";
import useIntersectionObserver from "./useIntersectionObserver";

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
}

const FadeInSection: React.FC<FadeInSectionProps> = ({
  children,
  className = "",
}) => {
  const [ref, entry] = useIntersectionObserver({ threshold: 0.1 });
  const isVisible = !!entry;

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {children}
    </div>
  );
};

export default FadeInSection;
