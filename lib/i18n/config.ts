export const locales = ["de", "en", "fr", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "de";

// short labels for the language switcher
export const localeNames: Record<Locale, string> = {
  de: "DE",
  en: "EN",
  fr: "FR",
  es: "ES",
};

// value for the <html lang> attribute
export const htmlLang: Record<Locale, string> = {
  de: "de-CH",
  en: "en",
  fr: "fr",
  es: "es",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
