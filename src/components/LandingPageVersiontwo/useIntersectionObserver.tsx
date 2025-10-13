"use client";
import { useState, useRef, useEffect } from "react";

const useIntersectionObserver = (
  options: IntersectionObserverInit = {}
): [(node: Element | null) => void, IntersectionObserverEntry | null] => {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [node, setNode] = useState<Element | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntry(entry);
        observer.current?.unobserve(entry.target);
      }
    }, options);

    const currentObserver = observer.current;
    if (node) currentObserver.observe(node);

    return () => currentObserver.disconnect();
  }, [node, options]);

  return [setNode, entry];
};

export default useIntersectionObserver;
