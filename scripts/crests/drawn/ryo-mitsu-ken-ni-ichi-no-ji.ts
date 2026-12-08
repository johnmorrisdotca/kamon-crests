// りやう三ッけんニ一の字, frame 14 R r1c2. The measurements are the 1892 cell's
// pixels about the printed circle, x right and y up.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carveWhere, disc, inside, mirrored, seg, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const CAP: V = [0, -137];
const CAP_RADIUS = 42;
const BLADE_GAP = 3.5;
const REACH = 130;
const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));

export function ryoMitsuKenNiIchiNoJiBuild(c: Builder): void {
  const k = (c.ring("ring-medium") - RING_GAP) / REACH;
  const bar: Region = [
    bowedArc([-83, 82], [83, 82], -8),
    seg([83, 82], [98, 63]),
    bowedArc([98, 63], [95, 45], 6),
    bowedArc([95, 45], [57, 45], 6),
    bowedArc([57, 45], [-57, 45], -3),
    bowedArc([-57, 45], [-95, 45], 6),
    bowedArc([-95, 45], [-98, 63], 6),
    seg([-98, 63], [-83, 82]),
  ];
  const middle = polygon([[0, 15], [36, -10], [18, -108], [-18, -108], [-36, -10]]);
  const middleSlot = polygon([[0, -23], [10, -31], [5, -113], [-5, -113], [-10, -31]]);
  const side: Region = [
    seg([-86, -19], [-46, -16]),
    seg([-46, -16], [-22, -110]),
    seg([-22, -110], [-39, -121]),
    seg([-39, -121], [-61, -86]),
    seg([-61, -86], [-99, -54]),
    bowedArc([-99, -54], [-86, -19], 2),
  ];
  const sideSlot = polygon([[-77, -42], [-65, -38], [-24, -105], [-29, -113], [-83, -53]]);
  const clearance = CAP_RADIUS + BLADE_GAP;
  const clipBlade = (blade: Region, slot: Region): Region[] => carveWhere(
    [...blade, ...slot, ...disc(CAP, clearance)],
    (p) => inside(blade, p) && !inside(slot, p) && vdist(p, CAP) > clearance,
  );
  const cap = carveWhere(
    [...disc(CAP, CAP_RADIUS), ...disc([0, 0], REACH)],
    (p) => vdist(p, CAP) < CAP_RADIUS && vdist(p, [0, 0]) < REACH,
  );
  const left = clipBlade(side, sideSlot);
  layerParts(c, () => {
    fillPart(c, "bar", [bar], { k });
    fillPart(c, "sword", cap, { k });
    fillPart(c, "sword", clipBlade(middle, middleSlot), { k });
    fillPart(c, "sword", left.map((piece) => piece.map(mirrored)), { k });
    fillPart(c, "sword", left, { k });
  }, true);
}
