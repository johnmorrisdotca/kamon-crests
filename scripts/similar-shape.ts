// The finished SVGs are filled paths on the same 200-unit page. Rasterize their union by scanline at twice the
// resolution of the 48-pixel thumbnail. All of this runs in pnpm data, with no browser, fonts or external renderer.
import { edgesOf, pointAt } from "../src/path-geometry.ts";

const SIDE = 48;
const SAMPLES = 2 * SIDE;
const STEP = 200 / SAMPLES;
type Point = [number, number];
type Crossing = { x: number; direction: number };

export const rasterize = (svg: string): Float64Array => {
  const ink = new Uint8Array(SAMPLES * SAMPLES);
  const sampleAt = (value: number): number => Math.ceil(Number((value / STEP - 0.5).toFixed(9)));
  const paths = svg.match(/<path\b[^>]*\/>/g) ?? [];
  for (const path of paths) {
    const match = /^<path (fill-rule="evenodd" )?d="([^"]+)"\/>$/.exec(path);
    if (!match) throw new Error(`Similarity rasterizer expects a filled path: ${path.slice(0, 100)}`);
    const edges = edgesOf(match[2]);
    const evenOdd = match[1] !== undefined;
    const rows: Crossing[][] = Array.from({ length: SAMPLES }, () => []);
    const line = ([ax, ay]: Point, [bx, by]: Point): void => {
      if (ay === by) return;
      const direction = ay < by ? 1 : -1;
      const first = Math.max(0, sampleAt(Math.min(ay, by)));
      const end = Math.min(SAMPLES, sampleAt(Math.max(ay, by)));
      for (let y = first; y < end; y += 1) {
        const x = ax + (bx - ax) * (((y + 0.5) * STEP - ay) / (by - ay));
        rows[y].push({ x: sampleAt(x), direction });
      }
    };
    let start = edges[0]?.a;
    for (const [index, edge] of edges.entries()) {
      const length = edge.c !== undefined ? Math.abs(edge.r! * edge.da!) : edge.via === undefined ? 0
        : Math.hypot(edge.a[0] - edge.via[0][0], edge.a[1] - edge.via[0][1])
        + Math.hypot(edge.via[0][0] - edge.via[1][0], edge.via[0][1] - edge.via[1][1])
        + Math.hypot(edge.via[1][0] - edge.b[0], edge.via[1][1] - edge.b[1]);
      const pieces = Math.max(1, Math.ceil(length / STEP));
      let from = edge.a;
      for (let part = 1; part <= pieces; part += 1) {
        const to = part === pieces ? edge.b : pointAt(edge, part / pieces);
        line(from, to);
        from = to;
      }
      if (edge.sub !== edges[index + 1]?.sub) {
        // SVG also closes open subpaths when filling them.
        line(edge.b, start);
        start = edges[index + 1]?.a;
      }
    }
    rows.forEach((crossings, y) => {
      crossings.sort((a, b) => a.x - b.x);
      let winding = 0;
      for (let at = 0; at < crossings.length - 1; at += 1) {
        winding += crossings[at].direction;
        if (evenOdd ? winding % 2 === 0 : winding === 0) continue;
        const from = Math.max(0, crossings[at].x);
        const to = Math.min(SAMPLES, crossings[at + 1].x);
        if (from < to) ink.fill(1, y * SAMPLES + from, y * SAMPLES + to);
      }
    });
  }

  const image = new Float64Array(SIDE * SIDE);
  for (let y = 0; y < SIDE; y += 1) {
    for (let x = 0; x < SIDE; x += 1) {
      const first = 2 * (y * SAMPLES + x);
      image[y * SIDE + x] = (ink[first] + ink[first + 1] + ink[first + SAMPLES] + ink[first + SAMPLES + 1]) / 4;
    }
  }

  return image;
};

const RINGS = 8;
const SECTORS = 12;
const GRID = 8;
const PIXELS = Array.from({ length: SIDE * SIDE }, (_, index) => {
  const x = (index % SIDE + 0.5) * 2 / SIDE - 1;
  const y = (Math.floor(index / SIDE) + 0.5) * 2 / SIDE - 1;
  const ring = Math.min(RINGS - 1, Math.floor(Math.hypot(x, y) * RINGS));
  const sector = Math.floor((Math.atan2(x, -y) / (2 * Math.PI) + 1) * SECTORS) % SECTORS;
  const cell = Math.floor((x + 1) * GRID / 2) + GRID * Math.floor((y + 1) * GRID / 2);
  return { x, y, ring, sector, cell };
});
const ringArea = new Float64Array(RINGS);
const sectorArea = new Float64Array(SECTORS);
for (const { ring, sector } of PIXELS) {
  ringArea[ring] += 1;
  sectorArea[sector] += 1;
}

export const describeShape = (svg: string) => {
  const image = rasterize(svg);
  const rings = new Float64Array(RINGS);
  const sectors = new Float64Array(SECTORS);
  const grid = new Float64Array(GRID * GRID);
  const moments = new Float64Array(5);
  let area = 0;
  image.forEach((ink, index) => {
    const { x, y, ring, sector, cell } = PIXELS[index];
    area += ink;
    rings[ring] += ink;
    sectors[sector] += ink;
    grid[cell] += ink;
    moments[0] += ink * x;
    moments[1] += ink * y;
    moments[2] += ink * x * x;
    moments[3] += ink * y * y;
    moments[4] += ink * x * y;
  });
  if (area === 0) throw new Error("Similarity rasterizer found no ink");

  return {
    grid,
    rings: rings.map((ink, ring) => ink / ringArea[ring]),
    sectors: sectors.map((ink, sector) => ink / sectorArea[sector]),
    profile: rings.map((ink) => ink / area),
    moments: moments.map((moment) => moment / area),
  };
};

const overlap = (a: Float64Array, b: Float64Array): number => {
  let shared = 0;
  let total = 0;
  for (let i = 0; i < a.length; i += 1) {
    shared += Math.min(a[i], b[i]);
    total += Math.max(a[i], b[i]);
  }
  return total === 0 ? 1 : shared / total;
};

type Shape = ReturnType<typeof describeShape>;
export const shapeScore = (a: Shape, b: Shape): number => {
  const moments = 1 - a.moments.reduce((sum, value, i) => sum + Math.abs(value - b.moments[i]), 0) / 5;
  return 0.50 * overlap(a.grid, b.grid) + 0.15 * overlap(a.rings, b.rings) + 0.15 * overlap(a.sectors, b.sectors)
    + 0.10 * overlap(a.profile, b.profile) + 0.10 * moments;
};
