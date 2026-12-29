// The lists the front page's tabs read: the site build supplies them, once, in a file of their own that every page shares.
import type { BookData, BookLinks, Samurai } from "./site-data.js";

declare const __PAGE_DATA__: {
  /** Each crest's cells in the 1892 book. */
  bookLinks: BookLinks;
  /** The frame of the 1891 book, for each crest drawn from it. */
  secondBook: Record<string, number>;
  /** The older drawings kept, by crest and revision. */
  archived: Record<string, Record<number, { version: string; local: boolean }>>;
  book: BookData;
  samurai: Samurai[];
};

export const PAGE_DATA = __PAGE_DATA__;
