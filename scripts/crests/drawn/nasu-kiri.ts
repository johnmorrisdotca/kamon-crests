// なすびきり, frame 24, right page, first row, fourth cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, disc, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = ([x, y]: V): V => [x - 175, 152 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const curve = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const stroke = (a: V, m: V, b: V, width: number): Region => {
  const edge = curve(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};
const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));

export function nasuKiriBuild(c: Builder): void {
  c.precision(4);
  const place = { k: 0.587 };
  const fill = (loops: Region[]): void => c.fill("eggplant", toPath(loops, place), "evenodd");

  // The tall shoot, the round bud with a notch below it, and the paired curls.
  const shoot = [
    thickSeg(at([175, 44]), at([175, 139]), 9),
    stroke([173, 62], [161, 49], [154, 38], 5),
    stroke([177, 62], [189, 49], [196, 38], 5),
  ];
  c.group(() => {
    for (const segment of shoot) fill([reversedRun(segment)]);
  });
  const bud: Region = [
    curve([154, 42], [154, 16], [175, 6]),
    curve([175, 6], [195, 16], [198, 41]),
    curve([198, 41], [192, 44], [185, 43]),
    line([185, 43], [176, 33]), line([176, 33], [170, 45]),
    curve([170, 45], [162, 45], [154, 42]),
  ];
  fill([bud]);

  const curls = [
    stroke([169, 85], [159, 79], [148, 78], 5),
    stroke([148, 78], [126, 71], [125, 57], 5),
    stroke([125, 57], [138, 47], [153, 53], 5),
    stroke([153, 53], [159, 62], [146, 72], 5),
    stroke([146, 72], [140, 67], [146, 62], 4.5),
    stroke([170, 121], [157, 106], [144, 101], 5),
    stroke([144, 101], [128, 104], [130, 120], 5),
    stroke([130, 120], [141, 125], [146, 117], 5),
    stroke([146, 117], [140, 112], [138, 116], 4),
    stroke([80, 130], [72, 110], [87, 94], 5),
    stroke([87, 94], [105, 94], [111, 103], 5),
    stroke([111, 103], [104, 116], [96, 110], 5),
    stroke([53, 102], [67, 85], [89, 93], 4.8),
    stroke([55, 120], [42, 125], [39, 113], 4.8),
    stroke([39, 113], [42, 104], [55, 103], 4.8),
    stroke([55, 103], [63, 112], [55, 120], 4.8),
  ];
  c.group(() => {
    for (const curl of curls) fill([reversedRun(curl)]);
    for (const curl of curls) fill([mirror(reversedRun(curl))]);
  });

  // A sideways fruit and its three pointed calyx leaves.
  const fruit: Region = [
    curve([150, 148], [109, 130], [67, 134]),
    curve([67, 134], [35, 151], [21, 182]),
    curve([21, 182], [25, 215], [48, 236]),
    curve([48, 236], [82, 248], [116, 239]),
    curve([116, 239], [135, 218], [140, 191]),
    curve([140, 191], [151, 163], [150, 148]),
  ];
  const sideCalyx: Region = [
    curve([161, 148], [124, 133], [92, 129]),
    curve([92, 129], [102, 144], [112, 146]),
    curve([112, 146], [94, 151], [86, 166]),
    curve([86, 166], [105, 180], [121, 175]),
    line([121, 175], [127, 195]),
    curve([127, 195], [142, 172], [163, 161]), line([163, 161], [161, 148]),
  ];
  const front: Region = [
    curve([174, 167], [139, 181], [119, 217]),
    curve([119, 217], [110, 267], [126, 289]),
    curve([126, 289], [175, 303], [224, 289]),
    curve([224, 289], [240, 267], [231, 217]),
    curve([231, 217], [211, 181], [174, 167]),
  ];
  const frontCalyx: Region = [
    curve([175, 154], [142, 182], [124, 206]),
    curve([124, 206], [142, 210], [158, 197]),
    curve([158, 197], [162, 216], [175, 220]),
    curve([175, 220], [188, 216], [192, 197]),
    curve([192, 197], [208, 210], [226, 206]),
    curve([226, 206], [208, 182], [175, 154]),
  ];
  layerParts(c, () => {
    fillPart(c, "eggplant", [fruit], place);
    fillPart(c, "eggplant", [mirror(fruit)], place);
    fillPart(c, "eggplant", [front], place, 2);
    fillPart(c, "eggplant", [sideCalyx], place, 1.65);
    fillPart(c, "eggplant", [mirror(sideCalyx)], place, 1.65);
    fillPart(c, "eggplant", [frontCalyx], place, 1.65);
    fillPart(c, "eggplant", [disc(at([175, 154]), 20)], place, 1.65);
  }, true);
}
