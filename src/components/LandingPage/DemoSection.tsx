// File: src/app/components/LandingPage/DemoSection.tsx
import React, { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";

const DemoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.5 }
    );

    const videoEl = videoRef.current;
    if (videoEl) observer.observe(videoEl);

    return () => {
      if (videoEl) observer.unobserve(videoEl);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      if (isInView) {
        video.muted = true;
        video.play().catch((e) => {
          console.warn("Autoplay failed", e);
        });
      } else {
        video.pause();
      }
    }
  }, [isInView]);

  const handleUnmute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      setIsMuted(true);
    }
  };
  return (
    // <section id="demo" className="py-16 bg-white relative overflow-hidden animate-on-scroll">
    //   <div className="container mx-auto px-4 text-center">
    //     <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
    //       See Reply Master AI in Action
    //     </h2>
    //     <div className="relative max-w-5xl mx-auto bg-gray-100 rounded-xl shadow-2xl p-6 md:p-10 border border-gray-200 animate-on-scroll-child hover:shadow-inner transition-shadow duration-300" style={{ transitionDelay: '0ms' }}>
    //       <div className="bg-white p-6 rounded-lg shadow-md text-left mb-8">
    //         <div className="flex items-center mb-3">
    //           <img src="https://placehold.co/40x40/e0e0e0/ffffff?text=P" alt="Page Icon" className="rounded-full mr-3" onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => (e.currentTarget.src='https://placehold.co/40x40/e0e0e0/ffffff?text=Error')} />
    //           <div>
    //             <p className="font-semibold text-gray-800">Your Business Page</p>
    //             <p className="text-xs text-gray-500">2 hours ago</p>
    //           </div>
    //         </div>
    //         <p className="text-gray-700 mb-4">&quot;Excited to announce our new product line! Check it out!&quot;</p>
    //         <div className="w-full h-48 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 mb-4">
    //           [Product Post Image Placeholder]
    //         </div>
    //         <p className="text-sm text-gray-600">120 Likes • 30 Comments</p>
    //       </div>

    //       <div className="space-y-6 mb-10 text-left animate-on-scroll-child" style={{ transitionDelay: '100ms' }}>
    //         <div className="flex items-start">
    //           <img src="https://placehold.co/32x32/a0a0a0/ffffff?text=U" alt="User Avatar" className="rounded-full mr-3 mt-1" onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => (e.currentTarget.src='https://placehold.co/32x32/a0a0a0/ffffff?text=Err')} />
    //           <div className="bg-blue-50 p-4 rounded-lg rounded-tl-none shadow-sm flex-grow">
    //             <p className="font-semibold text-gray-800">Customer Name 1</p>
    //             <p className="text-gray-700">&quot;This looks amazing! Can&apos;t wait to try it. 🎉&quot;</p>
    //           </div>
    //         </div>
    //         <div className="flex items-start justify-end">
    //           <div className="bg-blue-100 p-4 rounded-lg rounded-tr-none shadow-sm flex-grow text-right">
    //             <p className="font-semibold text-blue-700">Reply Master AI</p>
    //             <p className="text-gray-700">&quot;Thank you so much! We&apos;re thrilled you&apos;re excited. Let us know what you think! 😊&quot;</p>
    //           </div>
    //           <img src="https://placehold.co/32x32/6366f1/ffffff?text=AI" alt="AI Avatar" className="rounded-full ml-3 mt-1" onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => (e.currentTarget.src='https://placehold.co/32x32/6366f1/ffffff?text=Err')} />
    //         </div>

    //         <div className="flex items-start">
    //           <img src="https://placehold.co/32x32/a0a0a0/ffffff?text=U" alt="User Avatar" className="rounded-full mr-3 mt-1" onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => (e.currentTarget.src='https://placehold.co/32x32/a0a0a0/ffffff?text=Err')} />
    //           <div className="bg-red-50 p-4 rounded-lg rounded-tl-none shadow-sm flex-grow">
    //             <p className="font-semibold text-red-800">Customer Name 2</p>
    //             <p className="text-red-700">&quot;Your customer service is terrible! Still waiting for a reply from last week. 😡&quot;</p>
    //           </div>
    //         </div>
    //         <div className="relative flex justify-center mt-8 animate-on-scroll-child" style={{ transitionDelay: '200ms' }}>
    //           <div className="bg-yellow-500 text-white p-4 rounded-lg shadow-xl flex items-center space-x-3 notification-animated hover:scale-105 transition-transform duration-300">
    //             <Bell className="h-6 w-6" />
    //             <span className="font-semibold">Negative Comment Detected!</span>
    //             <span className="text-sm">Review required.</span>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <section id="demo" className="py-16 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          See Reply Master AI in Action
        </h2>

        <div className="relative max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-gray-200 transition-shadow duration-300">
          <div className="w-full aspect-w-16 aspect-h-9 bg-black relative">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              playsInline
              controls
              muted={isMuted}
              poster="https://placehold.co/640x360/cccccc/ffffff?text=Demo+Video"
            >
              <source src="/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {isMuted && (
              <button
                onClick={handleUnmute}
                className="absolute bottom-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-md shadow-lg hover:bg-yellow-600 transition"
              ></button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
export default DemoSection;
