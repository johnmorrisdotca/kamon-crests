import type { Builder } from "../../construct/builder.ts";
import { arcTo, circleCircle, DEG, nearest, onCircle, onPage, shortArc, toPath, touch, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

interface TomoeRimProfile {
  count: 2 | 3;
  rimAngle: number;
  head: Circle;
  tailRadius: number;
  paperTip: number;
  slitEndAngle?: number;
}

const rim: Circle = { c: [0, 0], r: 100 };

// These left-handed impressions are in reflected coordinates. The builder mirrors them back onto the page.
// 11 R2 C2 丸に三ッともゑ. The ring is struck separately from the commas.
export const ringedThreeTomoe: TomoeRimProfile = {
  count: 3, rimAngle: 46, head: { c: [2, 47], r: 36 }, tailRadius: 73, paperTip: -12,
};

// 11 R3 C1 左二ッともゑ, with the two heads placed half a turn apart and the printed narrow slit retained.
export const leftTwoTomoe: TomoeRimProfile = {
  count: 2, rimAngle: 47, head: { c: [0, 40], r: 40 }, tailRadius: 71, paperTip: -52, slitEndAngle: -23,
};

// 11 R4 C1 丸に二ッともゑ, with the ring and the white between it and the motif struck separately.
export const ringedTwoTomoe: TomoeRimProfile = {
  count: 2, rimAngle: 46, head: { c: [-4, 40], r: 40 }, tailRadius: 73, paperTip: -28,
};

/** A shoulder circle containing the head and touching the layout circle at the crown. */
function shoulderAt(crown: V, head: Circle): Circle {
  const normal = vmul(crown, 1 / rim.r);
  const [x, y] = vsub(crown, head.c);
  const r = (x * x + y * y - head.r * head.r) / (2 * (x * normal[0] + y * normal[1] - head.r));

  return { c: vadd(crown, vmul(normal, -r)), r };
}

function slitOutline(profile: TomoeRimProfile, crown: V, tailTip: V, shoulder: Circle, join: V, endAngle: number): Region {
  const cutStart = onCircle(profile.head.c, profile.head.r, profile.paperTip * DEG);
  // Continue slightly inside the lower head after the slit so the joined ink stays solid.
  const lowerHead: Circle = { c: vmul(profile.head.c, -1), r: profile.head.r - 0.55 };
  const lowerShoulder = shoulderAt(tailTip, lowerHead);
  const lowerJoin = touch(lowerShoulder, lowerHead);
  const normal = onCircle(rim.c, 1, endAngle * DEG);
  const taper = vadd(lowerHead.c, vmul(normal, lowerHead.r));
  const [x, y] = vsub(cutStart, taper);
  const r = -(x * x + y * y) / (2 * (x * normal[0] + y * normal[1]));
  const slit: Circle = { c: vadd(taper, vmul(normal, -r)), r };

  return [
    arcTo(rim, crown, tailTip, false),
    shortArc(lowerShoulder, tailTip, lowerJoin),
    shortArc(lowerHead, lowerJoin, taper),
    shortArc(slit, taper, cutStart),
    arcTo(profile.head, cutStart, join, false),
    shortArc(shoulder, join, crown),
  ];
}

/** Place the measured commas at equal angles, keeping the rim and the paper tapers tangent. */
export function tomoeRimBuild(c: Builder, profile: TomoeRimProfile, mirror: boolean, reach = R): void {
  const turn = 360 / profile.count;
  const crown = onCircle(rim.c, rim.r, (90 - profile.rimAngle) * DEG);
  const tailTip = onCircle(rim.c, rim.r, (90 - profile.rimAngle - turn) * DEG);
  const shoulder = shoulderAt(crown, profile.head);
  const join = touch(shoulder, profile.head);
  const innerTail: Circle = { c: vmul(tailTip, 1 - profile.tailRadius / rim.r), r: profile.tailRadius };
  const paperTip = nearest(
    circleCircle(profile.head.c, profile.head.r, innerTail.c, innerTail.r),
    onCircle(profile.head.c, profile.head.r, profile.paperTip * DEG),
  );
  const outline: Region = [
    arcTo(rim, crown, tailTip, false),
    arcTo(innerTail, tailTip, paperTip, true),
    arcTo(profile.head, paperTip, join, false),
    shortArc(shoulder, join, crown),
  ];
  const first = profile.slitEndAngle === undefined ? outline : slitOutline(profile, crown, tailTip, shoulder, join, profile.slitEndAngle);

  const place: Placing = { k: reach / rim.r, mirror };
  c.guideCircle(C0, reach);
  c.guideSpokes(profile.count, mirror ? -profile.rimAngle : profile.rimAngle, reach);
  for (const guide of [shoulder, profile.head, innerTail]) {
    c.guideCircle(onPage(guide.c, place), guide.r * place.k);
  }
  for (let i = 0; i < profile.count; i++) {
    c.fill("tomoe", toPath([i === 0 ? first : outline], { ...place, turn: i * turn }));
  }
}
