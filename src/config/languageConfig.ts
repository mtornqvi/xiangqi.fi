export const languageConfig = {
  defaultLocale: "fi",
  locales: ["fi", "en", "zh"],
};

// Define the LocalizedString type dynamically from the locales
export type LocalizedString = {
  [key in (typeof languageConfig.locales)[number]]: string;
};
