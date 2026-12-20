// 四ッあわ (四つ粟), frame 35 of the 1892 crest book, right page, first row: an upright body with a point above and below and a round
// shoulder at each corner, and a long head on each side whose inner end is set into the body's waist. Every curve is a circle that
// touches the next. Local units, y up; the figure is the same in all four quarters.
import type { Builder } from "../../construct/builder.ts";
import { carveWhere, disc, toPath, vdist, vsub } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export const YOTSU_AWA = { neck: [29.5, 76.6, 30], shoulder: [31.4, 31.3], inner: 25.2, hollow: [76.8, 61.1, 44.2], white: 3 } as const;

export function yotsuAwaBuild(c: Builder): void {
  const s = YOTSU_AWA;
  c.precision(3);
  c.guideCircle(C0, R);
  const half = s.white / 2;
  const cross = (u: V, p: V): number => u[0] * p[1] - u[1] * p[0];
  const neck: V = [s.neck[0], s.neck[1]];
  const neckR = s.neck[2];
  const shoulder: V = [s.shoulder[0], s.shoulder[1]];
  // The shoulder touches the neck's circle, and the inner end of the side head touches the shoulder.
  const shoulderR = vdist(neck, shoulder) - neckR;
  const inner: V = [s.inner, 0];
  const innerR = vdist(shoulder, inner) - shoulderR;
  const hollow: V = [s.hollow[0], s.hollow[1]];
  const hollowR = s.hollow[2];
  // The far end of the side head touches the hollow's circle and the outer circle.
  const endR = ((R - hollow[0]) ** 2 + hollow[1] ** 2 - hollowR ** 2) / (2 * (hollowR + R - hollow[0]));
  const end: V = [R - endR, 0];
  const touch = (a: V, ar: number, b: V): V => [a[0] + ((b[0] - a[0]) * ar) / vdist(a, b), a[1] + ((b[1] - a[1]) * ar) / vdist(a, b)];
  const [neckTouch, innerTouch, endTouch] = [touch(shoulder, shoulderR, neck), touch(shoulder, shoulderR, inner), touch(end, endR, hollow)];
  const fold = ([x, y]: V): V => [Math.abs(x), Math.abs(y)];
  const inBody = (p: V): boolean =>
    vdist(p, shoulder) <= shoulderR
    || (vdist(p, neck) >= neckR && vdist(p, inner) >= innerR && p[1] <= neck[1] && p[0] <= (p[1] >= shoulder[1] ? neckTouch[0] : innerTouch[0]));
  const inHead = (p: V): boolean =>
    vdist(p, inner) <= innerR || vdist(p, end) <= endR
    || (p[0] >= innerTouch[0] && p[0] <= endTouch[0] && p[1] <= shoulder[1] && vdist(p, shoulder) >= shoulderR && vdist(p, hollow) >= hollowR);
  // The white line: along the shoulder from where the hollow leaves it down to the inner end, and round the inner end.
  const onLine = (p: V): boolean =>
    (Math.abs(vdist(p, shoulder) - shoulderR) < half && p[1] < shoulder[1] && cross(vsub(inner, shoulder), vsub(p, shoulder)) >= 0 && vdist(p, hollow) >= hollowR)
    || (Math.abs(vdist(p, inner) - innerR) < half && cross(vsub(shoulder, inner), vsub(p, inner)) >= 0);
  const quarters = (o: V): V[] => (o[1] === 0 ? [[o[0], 0], [-o[0], 0]] : [[o[0], o[1]], [-o[0], o[1]], [-o[0], -o[1]], [o[0], -o[1]]]);
  const circles = [
    ...quarters(neck).flatMap((o) => disc(o, neckR)),
    ...quarters(shoulder).flatMap((o) => [...disc(o, shoulderR), ...disc(o, shoulderR - half), ...disc(o, shoulderR + half)]),
    ...quarters(inner).flatMap((o) => [...disc(o, innerR - half), ...disc(o, innerR + half)]),
    ...quarters(hollow).flatMap((o) => disc(o, hollowR)),
    ...quarters(end).flatMap((o) => disc(o, endR)),
  ];
  const ink = carveWhere(circles, (point) => {
    const p = fold(point);
    return (inBody(p) || inHead(p)) && !onLine(p);
  });
  c.fill("millet", toPath(ink, { k: 1 }), "evenodd");
}
