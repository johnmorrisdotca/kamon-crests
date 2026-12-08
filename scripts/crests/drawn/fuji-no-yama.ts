// ふじの山, frame 29, right page, second row, second cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 177, 144 - y];
const rule = (a: V, b: V): Piece => seg(at(a), at(b));
const sweep = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const channel = (a: V, m: V, b: V, width: number): Region => {
  const edge = sweep(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};

export function fujiNoYamaBuild(c: Builder): void {
  c.precision(3);
  const rim: Region = [
    sweep([24, 229], [68, 194], [98, 143]),
    sweep([98, 143], [107, 110], [112, 78]),
    sweep([112, 78], [121, 52], [147, 46]),
    sweep([147, 46], [157, 32], [171, 27]),
    sweep([171, 27], [186, 30], [192, 47]),
    sweep([192, 47], [213, 51], [225, 76]),
    sweep([225, 76], [235, 117], [263, 153]),

    // The thin ends of the three mist wisps are open at the right in the print.
    sweep([263, 153], [293, 154], [322, 156]),
    sweep([322, 156], [324, 158], [322, 160]),
    sweep([322, 160], [284, 158], [250, 160]),
    sweep([250, 160], [239, 168], [253, 178]),
    sweep([253, 178], [268, 179], [270, 180]),
    sweep([270, 180], [271, 182], [268, 184]),
    sweep([268, 184], [235, 181], [216, 185]),
    sweep([216, 185], [209, 193], [220, 199]),
    sweep([220, 199], [230, 199], [242, 201]),
    sweep([242, 201], [243, 203], [241, 205]),
    sweep([241, 205], [224, 204], [206, 204]),
    sweep([206, 204], [188, 205], [183, 212]),
    sweep([183, 212], [203, 213], [215, 214]),
    sweep([215, 214], [229, 224], [211, 233]),
    sweep([211, 233], [178, 233], [151, 236]),
    sweep([151, 236], [144, 244], [164, 246]),
    sweep([164, 246], [183, 251], [179, 262]),
    sweep([179, 262], [166, 264], [153, 264]),
    rule([153, 264], [86, 264]),
    sweep([86, 264], [79, 260], [82, 253]),
    sweep([82, 253], [99, 243], [116, 242]),
    sweep([116, 242], [123, 235], [111, 233]),
    sweep([111, 233], [63, 233], [24, 233]),
    sweep([24, 233], [22, 231], [24, 229]),
  ];
  const shoulderCuts = [
    channel([149, 46], [147, 89], [139, 132], 3.8),
    channel([191, 47], [193, 89], [206, 130], 3.8),
  ];
  const place = { k: 0.526 };
  c.fill("mount-fuji", toPath(carve([rim], shoulderCuts).map(reversedRun), place), "evenodd");
}
