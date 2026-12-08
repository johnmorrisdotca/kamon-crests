// 割り大根, frame 20, left page, third row, fourth cell from the right.
// The crop's centre is (175, 160); the printed shoulders and veins are measured in its pixels.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, mirrored, reversedRun, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 175, 160 - y];
const edge = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const bow = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), bow);
};
const vein = (a: V, m: V, b: V, w: number): Region => {
  const piece = edge(a, m, b);
  return piece.t === "L" ? thickSeg(piece.a, piece.b, w) :
    thickArc(piece.c, piece.r, w, Math.min(piece.a0, piece.a1), Math.max(piece.a0, piece.a1));
};

export function wariDaikonBuild(c: Builder): void {
  c.precision(3);
  const placing = { k: 0.603 };
  const ink = (loops: Region[]): void => c.fill("daikon", toPath(loops, placing), "evenodd");
  const rightRoot: Region = [
    edge([327, 156], [303, 246], [237, 299]),
    edge([237, 299], [208, 309], [177, 314]),
    edge([177, 314], [213, 292], [240, 256]),
    edge([240, 256], [251, 220], [265, 190]),
    edge([265, 190], [292, 162], [327, 156]),
  ];
  ink([rightRoot]);
  ink([reversedRun(rightRoot.map(mirrored))]);

  const crown: Region = [
    edge([23, 151], [46, 83], [100, 34]),
    edge([100, 34], [175, 8], [249, 31]),
    edge([249, 31], [306, 81], [327, 151]),
    edge([327, 151], [299, 148], [276, 160]),
    edge([276, 160], [253, 186], [244, 219]),
    edge([244, 219], [208, 217], [175, 210]),
    edge([175, 210], [154, 224], [139, 217]),
    edge([139, 217], [119, 205], [91, 205]),
    edge([91, 205], [81, 176], [60, 163]),
    edge([60, 163], [43, 153], [23, 151]),
  ];
  // The top blade and its side branches, taken from the middle of the printed lines.
  const centre: Region[] = [
    vein([175, 14], [163, 37], [135, 54], 4),
    vein([175, 14], [188, 32], [204, 40], 4),
    vein([204, 40], [221, 47], [227, 54], 4),
    vein([135, 54], [156, 61], [173, 74], 4),
    vein([173, 74], [195, 61], [227, 54], 4),
    vein([174, 69], [169, 117], [178, 163], 4.5),
    vein([175, 91], [142, 88], [106, 96], 4),
    vein([173, 111], [143, 105], [101, 120], 4),
    vein([174, 128], [143, 124], [112, 144], 4),
    vein([176, 152], [147, 151], [102, 175], 4),
    vein([177, 91], [214, 96], [239, 112], 4),
    vein([176, 114], [206, 119], [241, 139], 4),
    vein([177, 136], [211, 142], [240, 160], 4),
    vein([179, 157], [212, 167], [263, 171], 4),
    vein([179, 171], [215, 186], [253, 184], 4),
    vein([125, 116], [144, 117], [164, 110], 3.5),
    vein([160, 121], [149, 131], [131, 128], 3.5),
    vein([141, 143], [163, 147], [173, 158], 3.5),
    vein([167, 160], [143, 158], [126, 168], 3.5),
    vein([183, 130], [203, 128], [217, 139], 3.5),
    vein([198, 157], [217, 161], [233, 155], 3.5),
    vein([185, 179], [164, 177], [142, 186], 3.5),
    vein([170, 184], [158, 203], [148, 214], 4),
    vein([174, 188], [198, 202], [229, 209], 4),
  ];
  const left: Region[] = [
    vein([61, 162], [76, 118], [103, 75], 4),
    vein([57, 150], [80, 99], [111, 64], 4),
    vein([46, 148], [57, 116], [76, 88], 4),
    vein([36, 136], [48, 117], [61, 110], 4),
    vein([50, 90], [63, 78], [86, 67], 4),
    vein([63, 61], [89, 49], [112, 48], 4),
    vein([93, 36], [113, 32], [134, 34], 4),
    vein([117, 23], [140, 20], [155, 19], 4),
    vein([78, 166], [98, 155], [119, 159], 4),
    vein([78, 171], [104, 185], [117, 198], 4),
    vein([95, 176], [119, 187], [136, 210], 4),
    vein([114, 168], [133, 178], [149, 197], 4),
    vein([93, 148], [111, 136], [128, 137], 4),
    vein([105, 92], [119, 78], [136, 71], 4),
  ];
  const right: Region[] = [
    vein([280, 162], [259, 125], [238, 77], 4),
    vein([296, 156], [272, 121], [249, 97], 4),
    vein([305, 150], [288, 128], [269, 121], 4),
    vein([317, 143], [300, 115], [281, 104], 4),
    vein([304, 94], [283, 89], [261, 80], 4),
    vein([289, 72], [258, 61], [241, 47], 4),
    vein([267, 52], [238, 36], [208, 27], 4),
    vein([272, 172], [250, 173], [229, 179], 4),
    vein([258, 190], [231, 193], [208, 187], 4),
    vein([246, 204], [217, 205], [192, 195], 4),
    vein([253, 147], [230, 146], [210, 152], 4),
    vein([230, 118], [210, 111], [195, 109], 4),
    vein([226, 98], [207, 86], [193, 77], 4),
  ];
  ink(carve([crown], [...left, ...right, ...centre]).map(reversedRun));
}
