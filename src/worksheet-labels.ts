import { pt, text } from "./worksheet-pdf";

export interface Dot {
  x: number;
  y: number;
  label: string;
}

// A chain of overlapping squares belongs in one view, even if its ends are apart.
export const crowded = (dots: Dot[], scale: number): Dot[][] => {
  const remaining = new Set(dots);
  const groups: Dot[][] = [];
  for (const dot of dots) {
    if (!remaining.delete(dot)) continue;
    const group = [dot];
    for (const point of group) {
      for (const next of remaining) {
        if (Math.abs(point.x - next.x) * scale >= 0.8 || Math.abs(point.y - next.y) * scale >= 0.8) continue;
        group.push(next);
        remaining.delete(next);
      }
    }
    if (group.length > 1) groups.push(group.sort((a, b) => a.y - b.y || a.x - b.x));
  }
  return groups;
};

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const apart = (a: Box, b: Box): boolean =>
  a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y;

// Number each centre where there is room, beside its dot or on a short line. Returns the drawing and the centres left without a number.
export const numbered = (dots: Dot[], at: (dot: Dot) => [number, number], area: Box): { marks: string[]; left: Dot[] } => {
  const taken: Box[] = dots.map((dot) => {
    const [x, y] = at(dot);
    return { x: x - 0.4, y: y - 0.4, width: 0.8, height: 0.8 };
  });
  const marks: string[] = [];
  const left: Dot[] = [];
  for (const dot of dots) {
    const [x, y] = at(dot);
    const width = dot.label.length * 1.5;
    marks.push(`0 g ${pt(x - 0.4)} ${pt(y - 0.4)} ${pt(0.8)} ${pt(0.8)} re f`);
    const places = [0, 2.5, 5].flatMap((far) => [
      { x: x + 1.2 + far, y: y + 1 + far },
      { x: x - 1.2 - far - width, y: y + 1 + far },
      { x: x + 1.2 + far, y: y - 2.5 - far },
      { x: x - 1.2 - far - width, y: y - 2.5 - far },
    ].map((place) => ({ ...place, width, height: 2.2, far })));
    const place = places.find((p) => p.x >= area.x && p.x + width <= area.x + area.width && p.y >= area.y && p.y + p.height <= area.y + area.height
      && taken.every((other) => apart(p, other)));
    if (!place) {
      left.push(dot);
      continue;
    }
    taken.push(place);
    marks.push(text(dot.label, place.x, place.y, 7));
    if (place.far) marks.push(`0.3 G 0.3 w ${pt(x)} ${pt(y)} m ${pt(place.x < x ? place.x + width : place.x)} ${pt(place.y < y ? place.y + 2 : place.y)} l S`);
  }
  return { marks, left };
};
