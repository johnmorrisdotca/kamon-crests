// 雁金梅 from frame 25 R r1c1. Five geese look out between the five plum petals.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carve, carveWhere, disc, inside, mirrored, reversedRun, seg, thickSeg } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const centre: V = [0, 0];
const crown = { c: [0, 60] as V, r: 33 };
const shoulder: V = [33, 60];
const base: V = [7.5, 11.6];
const right = [arcTo(crown, [0, 93], shoulder, false), bowedArc(shoulder, base, 4)];
const petal = [...right, seg(base, [-base[0], base[1]]), ...reversedRun(right.map(mirrored))];
const petalInk = carve([petal], [disc(centre, 14.8), thickSeg([0, 13], [0, 35.5], 2.55), disc([0, 35.5], 1.55)]);

const point = (x: number, y: number): V => [(x - 176) * .6, (158 - y) * .6];
const outline = [
  bowedArc(point(209, 14), point(240, 35), -2.1),
  bowedArc(point(240, 35), point(233, 13), 1),
  seg(point(233, 13), point(249, 25)),
  bowedArc(point(249, 25), point(277, 49), 6),
  bowedArc(point(277, 49), point(310, 72), 2.4),
  bowedArc(point(310, 72), point(229, 85), -8),
  bowedArc(point(229, 85), point(209, 14), -5),
];
const eye = disc(point(257, 39), 1.4);
const throat = thickSeg(point(244, 39), point(274, 50), 1.35);
const bird = carveWhere(
  [...outline, ...eye, ...throat],
  (p) => inside(outline, p) && !inside(eye, p) && !inside(throat, p),
);

export function kariganeUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(5);
  layerParts(c, () => {
    for (const turn of [0, 72, 144, 216, 288]) fillPart(c, "goose", bird, { k: 1, turn });
    for (const turn of [0, 72, 144, 216, 288]) fillPart(c, "plum", petalInk, { k: 1, turn }, 1.6);
    fillPart(c, "plum", [disc(centre, 12.9)], { k: 1 });
  }, true);
}
