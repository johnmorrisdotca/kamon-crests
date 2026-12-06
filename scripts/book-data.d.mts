import type { BookSource } from "./crests/types.ts";

export function writeBookStates(catalogue: readonly { id: string; no: number; source?: BookSource; origin: "book" | "variant" }[]): void;

export function bookSourceCell(source: BookSource | undefined): { frame: number; page: "L" | "R"; row: number; col: number } | null;
