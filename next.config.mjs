/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.your-cdn.com" },
      // JSON server’da kendi domain’in varsa onu ekle
    ],
  },
};

export default nextConfig;
