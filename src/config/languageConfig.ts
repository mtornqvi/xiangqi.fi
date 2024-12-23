export const defaultLangs = "fi";
export const langs = ["fi", "en", "zh"];

export type LocalizedString = {
  [key in (typeof langs)[number]]: string;
};

export type Lang = typeof langs[number];
