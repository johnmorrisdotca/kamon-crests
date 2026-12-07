import type { BookSource } from "./crests/types.ts";

type Location = { frame: number; page: "L" | "R"; row: number; col: number };
type Cell = Location & { label: string | null; name: string | null; reading: string | null; family: string | null };
type State = { status: "drawn" | "missing" | "held"; crestIds?: string[] };
type States = { cells: Record<string, State>; counts: unknown };

export function writeBookStates(catalogue: readonly { id: string; no: number; source?: BookSource; origin: "book" | "variant" }[]): { index: Cell[]; states: States };

export function bookData(
  index: readonly Cell[],
  manifest: readonly { id: string; name: { ja: string; en: string; reading: string } }[],
  familyLabels: readonly { ja: string; en: string }[],
  states: States,
  coverage?: readonly { en?: string; sources?: string[] }[],
): { cells: (Cell & { nameEn: string | null; status: State["status"]; ourId: string | null })[]; families: { ja: string; en: string | null }[] };

export function bookSourceCell(source: BookSource | undefined): Location | null;
