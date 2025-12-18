// next.config.mjs
import "dotenv/config"; // loads from .env or .env.local
/** @type {import('next').NextConfig} */
const nextConfig = {
  // This tells Next.js exactly where your project lives
  // outputFileTracingRoot: __dirname,
  // Add this for the build activity position as per previous discussions (good practice)
  devIndicators: {
    // buildActivityPosition: "bottom-right",
    position: "bottom-right",
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "104.198.171.165" },
      { protocol: "https", hostname: "104.198.171.165" },

      { protocol: "http", hostname: "192.168.70.33" },
      { protocol: "http", hostname: "192.168.70.33", port: "8000" },
      { protocol: "http", hostname: "192.168.70.33", port: "8001" },

      { protocol: "http", hostname: "192.168.70.37" },
      { protocol: "http", hostname: "192.168.70.37", port: "8000" },
      { protocol: "http", hostname: "192.168.70.37", port: "8001" },

      { protocol: "http", hostname: "192.168.68.42" },
      { protocol: "http", hostname: "192.168.68.42", port: "8000" },
      { protocol: "http", hostname: "192.168.68.42", port: "8001" },

      { protocol: "http", hostname: "192.168.70.100" },
      { protocol: "http", hostname: "192.168.70.100", port: "8000" },
      { protocol: "http", hostname: "192.168.70.100", port: "8001" },

      { protocol: "https", hostname: "replymaster.ai" },
      { protocol: "https", hostname: "backend.replymaster.ai" },
      { protocol: "https", hostname: "chat.replymaster.ai" },
    ],
  },
};

export default nextConfig;
