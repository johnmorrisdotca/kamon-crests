type Wanted = { ja: string; en: string; issue?: number };
type Samurai = {
  id: string;
  en: string;
  ja: string;
  reading: string;
  years: string;
  house: { en: string; ja: string };
  line: { en: string; ja: string };
  crests: string[];
  wanted?: Wanted[];
  source: string;
};

export const SAMURAI: Samurai[];
export function wantedLink(wanted: Wanted): string;
