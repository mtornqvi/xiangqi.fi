import path from "path";

const nextI18NextConfig = {
  i18n: {
    locales: ["fi-FI", "en-US", "zh-CN"],
    defaultLocale: "fi-FI",
  },
  localePath: path.resolve("./public/locales"),
};

export default nextI18NextConfig;
