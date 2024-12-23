import type { NextConfig } from "next";
import { languageConfig } from "./config/languageConfig";

const nextConfig: NextConfig = {
  i18n: {
    defaultLocale: languageConfig.defaultLocale,
    locales: languageConfig.locales,
  },
};

export default nextConfig;
