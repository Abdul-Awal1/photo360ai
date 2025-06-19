// next.config.mjs
import "dotenv/config"; // loads from .env or .env.local
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add this for the build activity position as per previous discussions (good practice)
  devIndicators: {
    buildActivityPosition: "bottom-right",
    //  position: 'bottom-right',
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // You might see other configurations here depending on your create-next-app version
  // For example, if you explicitly set `output: 'export'` for static sites
};

export default nextConfig;
