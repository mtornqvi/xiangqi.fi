import type { NextConfig } from "next";

// Note: docker doesn't seem to like importing from other files here
const nextConfig: NextConfig = {
  // The standalone output mode creates a self-contained, minimal build
  // that can be deployed without requiring the full Next.js development environment.
  // It eliminates unnecessary files and dependencies, which helps reduce the deployment size.
  // 
  // How it works: When you use output: 'standalone', Next.js bundles your app
  // with only the necessary Node.js modules and places everything into the .next/standalone
  // directory during the build process. This ensures your app is more portable.
  output: 'standalone',
  i18n: {
    locales: ["fi-FI", "en-US", "zh-CN"],
    defaultLocale: "fi-FI",
    domains: [
      {
        domain: "xiangqi.fi",
        defaultLocale: "fi-FI",
      },
    ],
  },
};

export default nextConfig;
