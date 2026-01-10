/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/:prefix*/api/:path*",
        destination: `${process.env.API_GATEWAY}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
