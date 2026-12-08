// なすびきり, frame 24, right page, first row, fourth cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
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

  // The tall shoot and its three closed buds.
  const shoot = [
    thickSeg(at([175, 60]), at([175, 139]), 9),
    stroke([172, 94], [156, 82], [144, 75], 5),
    stroke([178, 94], [194, 82], [206, 75], 5),
  ];
  const bud: Region = [
    curve([154, 42], [154, 16], [175, 6]),
    curve([175, 6], [195, 16], [198, 41]),
    curve([198, 41], [189, 52], [180, 64]),
    line([180, 64], [170, 64]),
    curve([170, 64], [164, 51], [154, 42]),
  ];
  const budSeam: [V, V][] = [
    [[151, 40], [169, 45]], [[169, 45], [176, 33]],
    [[176, 33], [186, 45]], [[186, 45], [200, 40]],
  ];
  const sideBud: Region = [
    curve([161, 87], [145, 80], [130, 77]),
    curve([130, 77], [122, 69], [123, 57]),
    curve([123, 57], [136, 47], [147, 54]),
    curve([147, 54], [156, 62], [161, 87]),
  ];
  const notch: Region = [
    line([132, 78], [134, 68]), line([134, 68], [142, 72]),
    line([142, 72], [147, 63]), line([147, 63], [151, 76]),
    line([151, 76], [158, 82]), line([158, 82], [132, 78]),
  ];
  const buds = carve([sideBud], [notch]);


  const curls = [
    stroke([170, 121], [157, 106], [144, 101], 5),
    stroke([144, 101], [128, 104], [130, 120], 5),
    stroke([130, 120], [141, 125], [146, 117], 5),
    stroke([146, 117], [140, 112], [138, 116], 4),
    stroke([80, 130], [72, 110], [87, 94], 5),
    stroke([87, 94], [105, 94], [111, 103], 5),
    stroke([111, 103], [104, 116], [96, 110], 5),
    stroke([53, 102], [67, 85], [89, 93], 4.8),
    stroke([73, 132], [69, 107], [54, 102], 4.8),
    stroke([54, 102], [39, 105], [40, 117], 4.8),
    stroke([40, 117], [45, 124], [53, 119], 4.8),
    stroke([53, 119], [54, 113], [49, 112], 4.2),
  ];
  c.group(() => {
    fill(carve(shoot, []).map(reversedRun));
    fill(carve([bud], budSeam.map(([a, b]) => thickSeg(at(a), at(b), 3.5))).map(reversedRun));
    fill(buds.map(reversedRun));
    fill(buds.map((loop) => loop.map(mirrored)));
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
    line([92, 129], [103, 141]),
    line([103, 141], [115, 145]),
    line([115, 145], [101, 150]),
    line([101, 150], [87, 165]),
    line([87, 165], [104, 172]),
    line([104, 172], [121, 173]),
    line([121, 173], [126, 192]),
    curve([126, 192], [142, 172], [163, 161]), line([163, 161], [161, 148]),
  ];
  const front: Region = [
    curve([175, 167], [143, 183], [124, 217]),
    curve([124, 217], [115, 267], [130, 289]),
    curve([130, 289], [175, 303], [220, 289]),
    curve([220, 289], [235, 267], [226, 217]),
    curve([226, 217], [207, 183], [175, 167]),
  ];
  const frontCalyx: Region = [
    curve([175, 154], [145, 176], [125, 204]),
    line([125, 204], [145, 200]), line([145, 200], [159, 191]),
    line([159, 191], [162, 206]), line([162, 206], [175, 220]),
    line([175, 220], [188, 206]), line([188, 206], [191, 191]),
    line([191, 191], [205, 200]), line([205, 200], [225, 204]),
    curve([225, 204], [205, 176], [175, 154]),
  ];
  c.group(() => layerParts(c, () => {
    fillPart(c, "eggplant", [fruit], place);
    fillPart(c, "eggplant", [mirror(fruit)], place);
    fillPart(c, "eggplant", [front], place, 2);
    fillPart(c, "eggplant", [sideCalyx], place, 1.65);
    fillPart(c, "eggplant", [mirror(sideCalyx)], place, 1.65);
    fillPart(c, "eggplant", [frontCalyx], place, 1.65);
    fillPart(c, "eggplant", [disc(at([175, 154]), 20)], place, 1.65);
  }, true));
}
