// The site's addresses: a page for each view, type of crest, family, crest, book page, release and glossary part. The front page's script reads and
// writes them, the other pages link to them, and scripts/site.mjs writes a file for each. What is searched for, filtered or sorted stays in the query.
import { CHAPTERS, motifFamily } from "../src/manifest.js";

export type Place = { tab: string; type: string; fam: string; crest: string | null; group: string; release: string; bookPage: string };

const FRONT: Place = { tab: "catalogue", type: "", fam: "", crest: null, group: "", release: "", bookPage: "" };
const PLAIN = ["latest", "complexity", "parts", "shortlist", "samurai", "book", "more", "use"];

/** The site's front page, from any of its pages: their <base> leads there. */
export const root = () => new URL("./", document.baseURI);

export const crestPath = (id: string) => `crest/${id}/`;
export const familyPath = (id: string) => `${motifFamily(id)!.chapter}/${id}/`;
export const typePath = (id: string) => `${id}/`;
export const bookPath = ({ frame, page }: { frame: number; page: string }) => `book/${frame}-${page.toLowerCase()}/`;

/** The place a path names, read from the front page's own folder: `plants/fuji/`, `crest/sagari-fuji/`, `book/54-r/`. */
export const placeOf = (path: string): Place => {
  const [first = "", second = ""] = path.split("/").map(decodeURIComponent);
  if (first === "crest") return { ...FRONT, crest: second };
  if (CHAPTERS.some(({ id }) => id === first)) return { ...FRONT, type: first, fam: motifFamily(second)?.chapter === first ? second : "" };
  if (!PLAIN.includes(first)) return FRONT;
  return { ...FRONT, tab: first, ...(first === "parts" ? { group: second } : first === "latest" ? { release: second } : first === "book" ? { bookPage: second } : {}) };
};

/** The place an address names. */
export const placeAt = (address: string | URL) => placeOf(new URL(address, root()).pathname.slice(root().pathname.length));
