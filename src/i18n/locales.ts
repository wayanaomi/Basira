export const locales = [
  "en",
  "fr",
  "zh-CN",
  "ar",
  "es",
  "pt",
  "ha",
  "yo",
  "ig",
  "rw",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  "zh-CN": "简体中文",
  ar: "العربية",
  es: "Español",
  pt: "Português",
  ha: "Hausa",
  yo: "Yorùbá",
  ig: "Igbo",
  rw: "Kinyarwanda",
};

export const rtlLocales: Locale[] = ["ar"];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
