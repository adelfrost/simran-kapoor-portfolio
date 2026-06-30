/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["localhost"],
  },
  // Bundle the JSON content + data into the serverless functions so fs reads
  // (readContent, users, sites) work on Vercel's runtime.
  experimental: {
    outputFileTracingIncludes: {
      "/": ["./content/**", "./data/**"],
      "/[slug]": ["./content/**", "./data/**"],
      "/api/zavi/**": ["./content/**", "./data/**"],
      "/zavi/**": ["./content/**", "./data/**"],
    },
  },
};

export default nextConfig;
