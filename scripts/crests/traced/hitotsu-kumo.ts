// 一ッくも, frame 27 R r1c4. The outline is read from the two sides of the printed cell; each inside line is the cell's own line, drawn as a white line.
import type { Builder } from "../../construct/builder.ts";
import { C0, R, add, dist, flipX, mul, smooth, sub } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

// Each half starts and ends on the centreline. Reflect only the intermediate points.
const reflected = (right: Pt[]): Pt[] => [
  ...right,
  ...right.slice(1, -1).reverse().map((point) => flipX(point)),
];

const WHITE = 2.4;

// The two edges of one white line: along one side of its centreline, round the far end and back along the other side.
const band = (line: Pt[]): Pt[] => {
  const edge = (half: number): Pt[] => line.map((p, i) => {
    const a = line[Math.max(0, i - 1)];
    const b = line[Math.min(line.length - 1, i + 1)];
    return add(p, mul([a[1] - b[1], b[0] - a[0]], half / dist(a, b)));
  });
  const end = line[line.length - 1];
  const before = line[line.length - 2];
  return [...edge(WHITE / 2), add(end, mul(sub(end, before), WHITE / 2 / dist(before, end))), ...edge(-WHITE / 2).reverse()];
};

// A white line that stands clear of every edge: both ends are closed.
const mark = (line: Pt[]) => smooth([add(line[0], mul(sub(line[0], line[1]), WHITE / 2 / dist(line[0], line[1]))), ...band(line)], true, 0.8);

// The centrelines of the cell's lines. Lines the cell draws on both sides are the mean of the two sides, given here for the right side.
// The curl: it leaves the cleft under the plume, turns round the hook and sweeps out, round and down to the foot of the cloud.
const curl: Pt[] = [
  [109.4, 85.7], [109, 90.1], [109.9, 94.5], [112.2, 98.3], [115.7, 101], [119.8, 102.6], [124.2, 103],
  [128.3, 101.3], [131, 97.9], [131.7, 93.6], [132, 89.2], [134.7, 85.6], [138.2, 83], [142.5, 82.1], [146.9, 82.5],
  [150.9, 84.5], [154.2, 87.4], [158.4, 88.8], [162.4, 90.7], [165.4, 93.9], [167.1, 98], [167.5, 102.3],
  [166.5, 106.7], [166.6, 111.1], [166, 115.5], [163.6, 119.1], [160.5, 122.4], [157.4, 125.5], [153.9, 128.3],
  [150.2, 130.7], [146.6, 133.3], [142.8, 135.5], [138.5, 136.7], [134.2, 137.8], [129.9, 138.9], [125.6, 140.1],
  [121.7, 142.2], [117.6, 143.9],
];

// The arc under the hook, which also leaves the cleft.
const under: Pt[] = [
  [103, 87.8], [102.4, 91.8], [102.4, 95.8], [103.3, 99.8], [104.9, 103.5], [107.2, 106.8], [110.3, 109.4],
  [114, 111], [117.9, 111.7], [122, 111.7], [126, 111.2], [129.8, 110.1], [133.3, 108], [135.7, 104.8],
];

// The short arc below that, and the arc inside the sweep of the curl.
const below: Pt[] = [
  [107.7, 115.6], [111.5, 117.2], [115.7, 117.9], [119.8, 118.3], [124, 118.2], [127.9, 116.7],
];
const inside: Pt[] = [
  [149, 93.3], [152.2, 95.4], [155, 98.1], [157.1, 101.3], [157.7, 105.1], [157.3, 109], [155.4, 112.3],
  [152.6, 114.9],
];

// The three loose arcs low in the middle and the four marks in the plume, each where the cell has it. They are not paired.
const loose: Pt[][] = [
  [[112.5, 126.3], [109.2, 128], [105.6, 129.2], [101.9, 129.8], [98.2, 130.1], [94.5, 129.6], [90.7, 129.5]],
  [[95.2, 135.9], [99.3, 135.2], [103.4, 134.4], [107.4, 133.2], [111.3, 131.7], [115.3, 130.4], [119.2, 129],
[123.4, 128.8]],
  [[90.7, 136.5], [86, 135.4], [81.7, 133.1]],
];
const plume: Pt[][] = [
  [[74.7, 48.1], [78.1, 49], [81.3, 50.7], [84.4, 52.5], [87.5, 54.3]],
  [[83.7, 45.8], [87.2, 46.5], [90.7, 47.1]],
  [[106.7, 51.3], [108.9, 47.9], [110.6, 44.2]],
  [[114, 58.3], [116, 55], [118.4, 52.1], [121, 49.3], [124.2, 47.2], [127.2, 44.9]],
];

const crown = smooth(reflected([
  [100, 24], [111, 25], [120, 30], [124, 35], [137, 37], [149, 43], [158, 54],
  [144, 51], [132, 52], [120, 60], [111, 73], [100, 83],
]), true, 0.72);

// The curl and the arc under it open into the cleft, so their edges are part of the body's own outline.
const body = smooth(reflected([
  [100, 88], ...band(under), ...band(curl), [111.5, 81], [116.5, 77.5], [123, 64], [132, 58], [145, 57], [155, 60], [166, 59],
  [177, 64], [186, 75], [190, 84], [195, 92], [195, 101], [191, 109], [193, 119],
  [189, 129], [182, 135], [171, 137], [165, 146], [154, 152], [147, 153],
  [139, 161], [128, 164], [118, 163], [110, 173], [100, 176],
]), true, 0.8);

export function hitotsuKumoBuild(c: Builder): void {
  c.precision(1);
  c.guideCircle(C0, R);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  c.fill("cloud", crown.join(...plume.map(mark)), "evenodd");
  c.fill("cloud", body.join(mark(below), mark(below).mirror(), mark(inside), mark(inside).mirror(), ...loose.map(mark)), "evenodd");
}
