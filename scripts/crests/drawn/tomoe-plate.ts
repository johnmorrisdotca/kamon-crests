import type { Builder } from "../../construct/builder.ts";
import { arcTo, circleThrough, DEG, onCircle, onPage, shortArc, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

interface TomoeProfile {
  count: number;
  rimAngle: number;
  head: Circle;
  shoulderJoin: number;
  paperTip: number;
  tailRadius: number;
  tailCentre: V;
}

const rim: Circle = { c: [0, 0], r: 100 };

// The physical points of 右三ッともゑ at frame 11 R3 C2, in hundredths of the outer radius.
export const rightThreeTomoe: TomoeProfile = {
  count: 3,
  rimAngle: 10,
  head: { c: [0, 44], r: 37 },
  shoulderJoin: 180,
  paperTip: -8,
  tailRadius: 65,
  tailCentre: [19, -23],
};

export function tomoePlateBuild(c: Builder, profile: TomoeProfile, mirror: boolean, reach = R): void {
  const turn = 360 / profile.count;
  const crown = onCircle(rim.c, rim.r, (90 - profile.rimAngle) * DEG);
  const tailTip = onCircle(rim.c, rim.r, (90 - profile.rimAngle - turn) * DEG);
  const normal = onCircle(rim.c, 1, profile.shoulderJoin * DEG);
  const join = vadd(profile.head.c, vmul(normal, profile.head.r));
  const [dx, dy] = vsub(crown, join);
  // The shoulder centre lies on the head normal at the join. Solve its radius through the crown.
  const shoulderRadius = -(dx * dx + dy * dy) / (2 * (dx * normal[0] + dy * normal[1]));
  const shoulder: Circle = { c: vadd(join, vmul(normal, -shoulderRadius)), r: shoulderRadius };
  const paperTip = onCircle(profile.head.c, profile.head.r, profile.paperTip * DEG);
  const innerTail = circleThrough(tailTip, paperTip, profile.tailRadius, profile.tailCentre);
  const outline: Region = [
    arcTo(rim, crown, tailTip, false),
    shortArc(innerTail, tailTip, paperTip),
    arcTo(profile.head, paperTip, join, false),
    shortArc(shoulder, join, crown),
  ];

  const place: Placing = { k: reach / rim.r, mirror };
  c.guideCircle(C0, reach);
  c.guideSpokes(profile.count, mirror ? -profile.rimAngle : profile.rimAngle, reach);
  for (const guide of [shoulder, profile.head, innerTail]) {
    c.guideCircle(onPage(guide.c, place), guide.r * place.k);
  }
  for (let i = 0; i < profile.count; i++) {
    c.fill("tomoe", toPath([outline], { ...place, turn: i * turn }));
  }
}
