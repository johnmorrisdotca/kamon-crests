// 槍違い打ち締め, frame 27, right page, fourth row, first cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { bowedArc, carveWhere, disc, inside, mirrored, seg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = ([x, y]: V): V => [x - 151, 145 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const curve = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};

export function yariChigaiUchishimeBuild(c: Builder): void {
  c.precision(3);

  // The reading of the upper right member, with a narrow break in its curl.
  const outer: Region = [
    curve([206, 78], [211, 50], [234, 37]),
    curve([234, 37], [251, 39], [261, 53]),
    curve([261, 53], [256, 56], [251, 55]),
    curve([251, 55], [235, 50], [224, 59]),
    curve([224, 59], [225, 83], [242, 91]),
    curve([242, 91], [257, 77], [255, 66]),
    line([255, 66], [265, 63]),
    curve([265, 63], [269, 88], [248, 102]),
    curve([248, 102], [238, 103], [230, 102]),
    curve([230, 102], [228, 120], [211, 137]),
    line([211, 137], [60, 262]),
    curve([60, 262], [49, 270], [47, 260]),
    line([47, 260], [142, 172]),
    line([142, 172], [122, 156]),
    line([122, 156], [39, 238]),
    curve([39, 238], [29, 244], [28, 237]),
    line([28, 237], [149, 101]),
    curve([149, 101], [171, 79], [187, 76]),
    curve([187, 76], [197, 75], [206, 78]),
  ];
  const window: Region = [
    line([131, 150], [149, 165]), line([149, 165], [190, 130]),
    curve([190, 130], [204, 112], [197, 99]),
    curve([197, 99], [180, 95], [164, 111]),
    line([164, 111], [131, 150]),
  ];
  const unit = [outer, window, disc(at([211, 92]), 5.3)];
  const backOutline = outer.map(mirrored);
  const backWindow = window.map(mirrored);
  const visibleThrough = carveWhere([...backOutline, ...backWindow, ...window],
    (p) => inside(backOutline, p) && !inside(backWindow, p) && inside(window, p));
  layerParts(c, () => {
    fillPart(c, "spear", unit, { k: 0.59, mirror: true });
    fillPart(c, "spear", unit, { k: 0.59 }, WEIGHT.hair);
  }, true);
  layerParts(c, () => fillPart(c, "spear", visibleThrough, { k: 0.59 }), true);
}
