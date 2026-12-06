// A steps module's guides, written in short form by scripts/steps-module.ts and opened here into the same records. A circle guide
// is struck clockwise from its top about its centre, so its path follows from its centre and radius; the build checks that each
// module opens into exactly the construction it was written from.
import type { Guide } from "./render";

/**
 * A circle guide as its centre, radius, width number, part (an index into the part names) and unit, then its diameter and top as
 * its path writes them when they are not the radius and centre rounded; a line as its path, part and unit. A part or unit of 0 is
 * left off the end, and a guide that fits neither is written in full.
 */
export type PackedGuide = Guide | [number, number, number, number, number?, number?, number?, number?] | [string, number?, number?];

const n3 = (n: number): string => String(Math.round(n * 1000) / 1000);

/**
 * One guide, opened.
 *
 * @param guide - The guide in short form.
 * @param parts - The part names its part index counts in.
 * @returns The guide as it was built.
 */
export const openGuide = (guide: PackedGuide, parts: readonly string[]): Guide => {
  if (!Array.isArray(guide)) return guide;
  if (typeof guide[0] === "string") {
    const [d, part = 0, unit = 0] = guide as [string, number?, number?];

    return { type: "line", d, part: parts[part], unit };
  }
  const [x, y, r, width, part = 0, unit = 0, across = n3(2 * r), top = n3(y - r)] = guide as [number, number, number, number, number?, number?, number?, number?];

  return { type: "circle", d: `M${x} ${top}a${r} ${r} 0 1 1 0 ${across} ${r} ${r} 0 1 1 0-${across}z`, part: parts[part], unit, at: [x, y], width };
};

/**
 * A steps module's guides, opened.
 *
 * @param parts - The part names, each written once.
 * @param guides - The guides in short form.
 * @returns The guides as they were built.
 */
export const openGuides = (parts: readonly string[], guides: readonly PackedGuide[]): Guide[] => guides.map((guide) => openGuide(guide, parts));
