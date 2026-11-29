type Point = [number, number];

export type PathSegment =
  | { c: "M" | "L"; p: Point }
  | { c: "C"; a: Point; b: Point; p: Point }
  | { c: "A"; r: number; large: 0 | 1; sweep: 0 | 1; p: Point }
  | { c: "Z" };

export function writePath(segments: readonly PathSegment[], decimals?: number, snap?: boolean): string;
