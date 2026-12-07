/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["172.16.174.147"],
  output: "export",
  trailingSlash: true,
}

export default nextConfig
