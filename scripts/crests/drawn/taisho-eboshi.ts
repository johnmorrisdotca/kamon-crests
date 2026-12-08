// 大将烏帽子, frame 43, right page, first row, first cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 168, 144 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));

const curve = (a: V, middle: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (middle[0] - a[0]) - dx * (middle[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const cord = (a: V, m: V, b: V, width: number): Region => {
  const edge = curve(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};

export function taishoEboshiBuild(c: Builder): void {
  c.precision(3);
  const placing = { k: 0.55 };
  const fill = (loops: Region[]): void => c.fill("eboshi-cap", toPath(loops, placing), "evenodd");

  // The cords pass under the band and emerge at the unequal left and right knots.
  const cordMeasurements: [V, V, V, number][] = [
    [[32, 231], [23, 214], [59, 203], 9],
    [[59, 203], [87, 199], [107, 188], 9],
    [[65, 184], [86, 220], [130, 231], 8],
    [[130, 231], [150, 224], [168, 207], 8],
    [[126, 197], [150, 238], [177, 246], 9],
    [[177, 246], [220, 232], [243, 201], 9],
    [[202, 208], [222, 231], [248, 229], 9],
    [[248, 229], [276, 214], [287, 183], 9],
  ];

  const brim: Region = [
    curve([51, 178], [103, 178], [159, 195]),
    curve([159, 195], [217, 194], [261, 178]),
    line([261, 178], [260, 199]),
    curve([260, 199], [213, 209], [166, 209]),
    curve([166, 209], [118, 187], [79, 186]),
    curve([79, 186], [64, 187], [51, 184]),
    line([51, 184], [51, 178]),
  ];
  const crown: Region = [
    curve([52, 173], [67, 102], [107, 48]),
    curve([107, 48], [162, 20], [220, 13]),
    curve([220, 13], [280, 37], [299, 83]),
    curve([299, 83], [287, 101], [260, 113]),
    curve([260, 113], [245, 119], [229, 117]),
    curve([229, 117], [201, 97], [183, 59]),
    curve([183, 59], [192, 95], [215, 119]),
    curve([215, 119], [234, 127], [255, 119]),
    curve([255, 119], [261, 147], [262, 173]),
    curve([262, 173], [211, 190], [164, 189]),
    curve([164, 189], [103, 166], [52, 173]),
  ];
  for (const [index, parameters] of cordMeasurements.entries()) {
    const overlap = cordMeasurements.slice(index - index % 2 + 2).map(([a, m, b, width]) => cord(a, m, b, width + 4));
    fill(carve([cord(...parameters)], [brim, crown, ...overlap]).map(reversedRun));
  }
  fill([brim]);
  fill(carve([crown], [cord([219, 124], [218, 155], [218, 184], 3.2)]).map(reversedRun));

  const leftKnot: Region = [
    curve([29, 232], [35, 227], [45, 234]),
    curve([45, 234], [57, 238], [57, 248]),
    curve([57, 248], [48, 256], [37, 250]),
    curve([37, 250], [29, 244], [29, 232]),
  ];
  const leftTassel: Region = [
    curve([46, 248], [60, 240], [73, 249]),
    curve([73, 249], [85, 251], [87, 263]),
    curve([87, 263], [95, 272], [86, 279]),
    curve([86, 279], [74, 278], [70, 280]),
    curve([70, 280], [58, 286], [51, 276]),
    curve([51, 276], [46, 266], [46, 248]),
  ];
  const rightKnot: Region = [
    curve([278, 174], [278, 165], [288, 165]),
    curve([288, 165], [304, 167], [302, 178]),
    curve([302, 178], [295, 187], [285, 186]),
    curve([285, 186], [277, 182], [278, 174]),
  ];
  const rightTassel: Region = [
    curve([285, 167], [275, 159], [277, 151]),
    curve([277, 151], [281, 145], [290, 145]),
    curve([290, 145], [294, 132], [304, 135]),
    curve([304, 135], [312, 138], [313, 150]),
    curve([313, 150], [321, 157], [314, 165]),
    curve([314, 165], [305, 174], [297, 169]),
    curve([297, 169], [289, 165], [285, 167]),
  ];
  fill([leftKnot]);
  fill(carve([leftTassel], [cord([45, 253], [52, 249], [58, 247], 3)]).map(reversedRun));
  fill([rightKnot]);
  fill(carve([rightTassel], [cord([283, 166], [291, 162], [300, 167], 3)]).map(reversedRun));
}
