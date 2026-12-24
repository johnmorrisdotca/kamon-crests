// 折れ鷹の羽: one hawk feather folded across its middle, measured from frame 25 of the 1891 crest book. The tip half lies in front; a
// white line follows the edge it is folded along and each printed line inside.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, reversedRun, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "hawk-feather";
const k = 0.9168;
const W = 2;
const rule = (a: V, b: V): Region => thickSeg(a, b, W);
const strip = (...marks: Mark[]): Region[] => stripRun(marks, W);

const front: Region = smoothRun([
  [28, 54.7, 1], [-54, 57.2, 1], [-71, 47.6], [-84.4, 30], [-92, 6], [-91, -17], [-82.4, -33.4], [-66, -37.6], [-45.6, -31.8], [-31, -19.6],
  [-15, -5, 1], [-3.6, 15.4], [10.6, 35.6],
]);
const back: Region = smoothRun([
  [28, 54.7, 1], [51, 44.6], [71, 28.8], [85.6, 13], [92.6, -5], [92, -23], [84.6, -37, 1], [72, -45.4, 1], [52, -46.8], [34, -45],
  [17, -34.6], [0.6, -18.4], [-15, -5, 1], [-3.6, 15.4], [10.6, 35.6],
]);
const parting = strip([-18, -10.4, 1], [-15, -5], [-3.6, 15.4], [10.6, 35.6], [28, 54.7], [31, 57.8, 1]);

const pinch: Mark = [-61.6, 2.4, 1];
const tipLeft: Mark[] = [[-27, 60, 1], [-39.6, 42], [-50, 26], pinch];
const tipRight: Mark[] = [[-13, 60, 1], [-33, 39.4], [-46.4, 20], pinch];
const tipShaft: Region = [...smoothRun(tipLeft, false), ...reversedRun(smoothRun(tipRight, false)), seg([-13, 60], [-27, 60])];
const tipLines = [...strip(...tipLeft), ...strip(...tipRight), disc([pinch[0], pinch[1]], W / 2), ...strip(pinch, [-66.4, -11], [-70.4, -25], [-73, -42, 1])];
const overTop: Region = [seg([-60, 57.38], [40, 54.33]), seg([40, 54.33], [40, 70]), seg([40, 70], [-60, 70]), seg([-60, 70], [-60, 57.38])];

const footRight: Mark[] = [[4, 36, 1], [22, 26.6], [42, 11.4], [60, -7.4], [75, -26], [84.6, -40], [89, -56], [92, -68, 1]];
const footLeft: Mark[] = [[-2, 32, 1], [15.6, 20.4], [37, 3.4], [55, -14.4], [66, -28], [72.4, -43], [77, -60], [79.4, -70, 1]];
const footShaft: Region = [...smoothRun(footRight, false), seg([92, -68], [79.4, -70]), ...reversedRun(smoothRun(footLeft, false)), seg([-2, 32], [4, 36])];
const footLines = [...strip(...footRight), ...strip(...footLeft)];
const underFoot: Region = smoothRun([[104, -44, 1], [91, -54.6], [84, -58.8], [75, -59.6], [64, -57, 1], [64, -90, 1], [104, -90, 1]]);

const tipBarbs = [
  rule([-46, 29.7], [-100, 7.4]), rule([-52, 19], [-104, -2]), rule([-58, 6.4], [-104, -11.2]),
  rule([-48.2, 25.1], [-32, -26]), rule([-54.6, 17.4], [-38, -32.6]), rule([-61, 4], [-47.4, -37.6]),
  rule([-27.4, 51], [-10.4, 2]), rule([-20.3, 62], [-2.6, 9.4]), rule([-9.4, 60], [3, 23]),
];
const footBarbs = [
  rule([18.6, 46], [22.8, 22.6]), rule([25, 54], [32.8, 15.4]), rule([32.7, 58], [44, 6]),
  rule([21, 19.6], [-12, 11]), rule([31.6, 12.4], [-18, -0.4]), rule([41, 5], [-20, -10.6]),
];
const footRims = [
  strip([74, 29, 1], [77.8, 15], [78.6, -3], [72.4, -26, 1]), strip([82, 20, 1], [84, 6], [83.6, -10], [77, -32, 1]), strip([89, 12.6, 1], [89.2, -3], [87.8, -18], [80.6, -36, 1]),
  strip([9, -28.6, 1], [26, -32.6], [46, -32.4], [69, -27.4, 1]), strip([18, -37.4, 1], [34, -38], [52, -37.2], [71.4, -32.9, 1]), strip([28.6, -45, 1], [42, -43.4], [57, -42], [73, -39, 1]),
].flat();

export const oreTakanohaBuild = (c: Builder): void => {
  c.precision(4);
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill(motif, toPath(carve([front], [tipShaft, ...tipLines, ...tipBarbs, ...parting]), { k }), "evenodd");
    c.fill(motif, toPath(carve([tipShaft], [...tipLines, overTop]), { k }));
    c.fill(motif, toPath(carve([back], [footShaft, ...footLines, ...footBarbs, ...footRims, ...parting]), { k }), "evenodd");
    c.fill(motif, toPath(carve([footShaft], [...footLines, ...parting, front, underFoot]), { k }));
  });
};
