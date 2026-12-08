// 槍違い打ち締め, frame 27, right page, fourth row, first cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { bowedArc, carveWhere, disc, inside, mirrored, reversedRun, seg, thickSeg } from "../../construct/compass.ts";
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

  const crownLeft = curve([198, 99], [183, 92], [161, 110]);
  const crownRight = curve([193, 132], [209, 112], [198, 99]);

  // The reading of the upper right member, with a narrow break in its curl.
  const outer: Region = [
    curve([206, 78], [211, 50], [234, 37]),
    curve([234, 37], [247, 37], [258, 46]),
    curve([258, 46], [258, 50], [253, 53]),
    curve([253, 53], [236, 49], [224, 59]),
    curve([224, 59], [225, 83], [242, 91]),
    curve([242, 91], [257, 77], [255, 66]),
    line([255, 66], [265, 59]),
    curve([265, 59], [269, 88], [248, 102]),
    curve([248, 102], [238, 103], [230, 102]),
    curve([230, 102], [228, 120], [211, 137]),
    line([211, 137], [60, 262]),
    curve([60, 262], [49, 270], [47, 260]),
    line([47, 260], [193, 132]),
    crownRight, crownLeft,
    line([161, 110], [39, 238]),
    curve([39, 238], [29, 244], [28, 237]),
    line([28, 237], [149, 101]),
    curve([149, 101], [171, 79], [187, 76]),
    curve([187, 76], [197, 75], [206, 78]),
  ];
  const eye = disc(at([211, 92]), 3.9);
  const unit = [outer, eye];
  const slot = [
    line([39, 238], [161, 110]), ...reversedRun([crownRight, crownLeft]),
    line([193, 132], [47, 260]), line([47, 260], [39, 238]),
  ];
  const back = outer.map(mirrored);
  const backEye = eye.map(mirrored);
  const rear = carveWhere([...back, ...backEye, ...slot], (point) =>
    inside(back, point) && !inside(backEye, point) && !inside(slot, point));
  const strips = [
    thickSeg(at([147, 98]), at([201, 156]), 10.5),
    thickSeg(at([106, 145]), at([162, 198]), 10.5),
  ];
  const visible = carveWhere([...strips.flat(), ...slot], (point) =>
    inside(slot, point) && strips.some((strip) => inside(strip, point)));

  layerParts(c, () => {
    fillPart(c, "spear", rear, { k: 0.59 });
    fillPart(c, "spear", visible, { k: 0.59 });
    fillPart(c, "spear", unit, { k: 0.59 }, WEIGHT.hair);
  }, true);
}
