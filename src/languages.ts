// Captions, part names and controls use the same language codes as the optional catalogue entries.
export const LOCALE_LANGUAGES = ["zh-Hans", "zh-Hant", "de", "fr", "es", "ko"] as const;
export type LocaleLanguage = (typeof LOCALE_LANGUAGES)[number];
export const LANGUAGES = ["en", "ja", ...LOCALE_LANGUAGES] as const;
