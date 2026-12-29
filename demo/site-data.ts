import type { BookSearchCell } from "../src/search.js";

export type BookCell = BookSearchCell & {
  frame: number;
  page: "L" | "R";
  row: number;
  col: number;
  ourId: string | null;
  status: "drawn" | "missing" | "held";
};

export type BookLinks = Record<string, { hash: string; frame: number; page: "L" | "R"; row: number; col: number }[]>;

type BookCounts = Record<BookCell["status"] | "cells", number>;
export type BookData = {
  cells: BookCell[];
  families: { ja: string; en?: string | null }[];
  counts: { totals: BookCounts; frames: Record<string, BookCounts>; pages: Record<string, BookCounts> };
};

type Names = { en: string; ja: string };
export type Wanted = Names & { link: string };
export type Samurai = Names & { id: string; reading: string; years: string; house: Names; line: Names; source: string; crests: string[]; wanted: Wanted[] };
