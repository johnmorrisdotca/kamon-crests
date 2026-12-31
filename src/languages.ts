// Captions, part names and controls use the same language codes as the optional catalogue entries.
/**
 * The language codes that have an /i18n/<lang> entry point.
 *
 * @example
 * ```ts
 * import { LOCALE_LANGUAGES } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(LOCALE_LANGUAGES.includes("fr")); // true
 * ```
 */
export const LOCALE_LANGUAGES = ["zh-Hans", "zh-Hant", "de", "fr", "es", "ko"] as const;
/**
 * One of the codes in `LOCALE_LANGUAGES`.
 *
 * @example
 * ```ts
 * import type { LocaleLanguage } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const lang: LocaleLanguage = "fr";
 * console.log(`@johnmorrisdotca/kamon-crests/i18n/${lang}`);
 * ```
 */
export type LocaleLanguage = (typeof LOCALE_LANGUAGES)[number];
export const LANGUAGES = ["en", "ja", ...LOCALE_LANGUAGES] as const;
