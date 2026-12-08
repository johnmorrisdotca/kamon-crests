// 二ひきひよとり, frame 44, right page, fourth row, fourth cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 183, 135 - y];
const arc = (start: V, through: V, end: V): Piece => {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const rise = (dy * (through[0] - start[0]) - dx * (through[1] - start[1])) / Math.hypot(dx, dy);

  return bowedArc(at(start), at(end), rise);
};
const band = (start: V, through: V, end: V, width: number): Region => {
  const edge = arc(start, through, end);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};
const line = (start: V, end: V): Piece => seg(at(start), at(end));

export function niwaHiyodoriBuild(c: Builder): void {
  c.precision(4);
  const place = { k: 0.503 };
  const fill = (...loops: Region[]): void => c.fill("bulbul", toPath(loops, place), "evenodd");

  // Upper bird, with its long upright breast and the folded wing on its back.
  const upperBody = [
    arc([100, 56], [115, 33], [136, 23]), arc([136, 23], [151, 24], [160, 33]),
    line([160, 33], [172, 47]), line([172, 47], [155, 54]),
    arc([155, 54], [144, 70], [139, 88]), arc([139, 88], [124, 121], [106, 138]),
    arc([106, 138], [79, 148], [50, 157]), line([50, 157], [37, 149]),
    arc([37, 149], [60, 132], [67, 102]), arc([67, 102], [68, 86], [69, 77]),
    arc([69, 77], [80, 59], [100, 56]),
  ];
  const upperBreast = [
    arc([108, 57], [121, 32], [138, 29]), arc([138, 29], [149, 29], [153, 36]),
    arc([153, 36], [148, 48], [151, 54]), arc([151, 54], [142, 65], [138, 83]),
    arc([138, 83], [126, 110], [108, 130]), arc([108, 130], [89, 141], [73, 141]),
    arc([73, 141], [94, 121], [101, 104]), arc([101, 104], [114, 80], [108, 57]),
  ];
  const upperWing = [
    arc([104, 59], [91, 58], [81, 65]), arc([81, 65], [71, 82], [73, 96]),
    arc([73, 96], [69, 116], [63, 127]), arc([63, 127], [82, 121], [93, 106]),
    arc([93, 106], [103, 90], [104, 75]), arc([104, 75], [107, 66], [104, 59]),
  ];
  fill(reversedRun(upperBody), upperBreast, upperWing,
    disc(at([159, 45]), 2.35));
  fill(reversedRun(disc(at([136, 42]), 3.6)));

  const upperFeathers: [V, V, V, number][] = [
    [[94, 60], [95, 65], [101, 70], 3.5],
    [[78, 72], [91, 75], [101, 81], 3.6],
    [[74, 84], [87, 88], [100, 93], 4.1],
    [[74, 97], [83, 99], [92, 104], 4.1],
    [[67, 120], [73, 115], [77, 110], 5],
    [[76, 120], [81, 118], [86, 112], 4.6],
  ];
  const upperTail: [V, V, V, number][] = [
    [[67, 122], [51, 132], [32, 152], 5],
    [[71, 131], [57, 139], [42, 154], 5],
    [[69, 141], [58, 151], [46, 165], 5],
  ];
  const upperFeet: [V, V, V, number][] = [
    [[111, 131], [126, 125], [153, 126], 5],
    [[122, 127], [131, 132], [147, 137], 5],
    [[123, 130], [131, 138], [143, 144], 4.6],
    [[105, 138], [96, 150], [95, 170], 5],
    [[95, 170], [112, 169], [130, 172], 5],
    [[101, 170], [116, 178], [134, 184], 5],
    [[98, 170], [103, 174], [109, 177], 4.8],
  ];
  c.group(() => {
    for (const [a, m, b, width] of [...upperFeathers, ...upperTail, ...upperFeet]) {
      fill(reversedRun(band(a, m, b, width)));
    }
  });

  // Lower bird, a different pose, with the head down and the fan of the tail open.
  const lowerBody = [
    line([174, 152], [189, 140]), arc([189, 140], [203, 137], [213, 139]),
    arc([213, 139], [226, 145], [239, 151]), arc([239, 151], [265, 148], [282, 156]),
    arc([282, 156], [290, 166], [295, 184]), arc([295, 184], [309, 190], [321, 201]),
    arc([321, 201], [307, 205], [290, 202]), arc([290, 202], [296, 212], [301, 222]),
    arc([301, 222], [281, 229], [264, 220]), arc([264, 220], [246, 209], [229, 201]),
    arc([229, 201], [215, 187], [205, 166]), arc([205, 166], [191, 158], [174, 152]),
  ];
  const lowerBreast = [
    arc([192, 147], [201, 142], [213, 143]), arc([213, 143], [225, 148], [238, 155]),
    arc([238, 155], [236, 174], [249, 187]), arc([249, 187], [266, 202], [282, 203]),
    arc([282, 203], [285, 215], [289, 222]), arc([289, 222], [274, 217], [262, 211]),
    arc([262, 211], [240, 199], [226, 190]), arc([226, 190], [216, 178], [211, 164]),
    arc([211, 164], [199, 154], [192, 147]),
  ];
  const lowerWing = [
    arc([243, 155], [265, 152], [279, 160]), arc([279, 160], [287, 170], [290, 181]),
    arc([290, 181], [274, 184], [258, 177]), arc([258, 177], [248, 174], [244, 177]),
    arc([244, 177], [240, 168], [243, 155]),
  ];
  const lowerFlights: [V, V, V][] = [
    [[252, 183], [260, 185], [272, 195]],
    [[265, 184], [276, 188], [286, 197]],
    [[282, 187], [292, 190], [303, 198]],
  ];
  fill(...carve([lowerBody], [
    lowerBreast, lowerWing,
    ...lowerFlights.map(([a, m, b]) => band(a, m, b, 3.3)),
  ]).map(reversedRun));
  fill(reversedRun(disc(at([208, 147]), 3.8)));

  const lowerInk: [V, V, V, number][] = [
    [[202, 139], [201, 130], [213, 130], 4.5],
    [[213, 130], [224, 133], [226, 141], 4.5],
    [[247, 159], [252, 161], [256, 162], 3.2],
    [[260, 157], [264, 159], [267, 160], 3.2],
    [[250, 174], [260, 169], [277, 170], 3.5],
    [[279, 167], [284, 171], [286, 176], 3.5],
    [[289, 218], [309, 233], [330, 235], 5],
    [[297, 215], [315, 227], [335, 229], 4.8],
    [[304, 215], [321, 222], [334, 224], 4.5],
    [[261, 216], [257, 225], [263, 230], 5],
    [[282, 224], [274, 237], [269, 242], 5],
    [[271, 235], [255, 229], [235, 240], 5],
    [[252, 231], [238, 234], [232, 244], 4.5],
  ];
  c.group(() => {
    for (const [a, m, b, width] of lowerInk) fill(reversedRun(band(a, m, b, width)));
  });
}
