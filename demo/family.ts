import type { DemoLanguage } from "../scripts/demo-words.js";

// The shared classic script is installed by the page template before the page module runs.
declare global {
  function familyLanguage(options: {
    id: string;
    words: Readonly<Record<DemoLanguage, Readonly<Record<string, string>>>>;
    onChange: (lang: DemoLanguage) => void;
  }): { lang: DemoLanguage; say: () => void };
  const familyHelp: { refresh: () => void } | undefined;
}
