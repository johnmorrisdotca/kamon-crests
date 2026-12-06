import type { CrestRecord } from "../src/manifest.types.ts";
import type { Term } from "../src/parts.ts";

export function match(
  entries: readonly { ja: string; reading?: string; sources?: string[] }[],
  ours: readonly CrestRecord[],
  motifs: readonly Term[],
): { ja: string; have: string | null; by: string | null; extra?: boolean; sources?: string[] }[];
