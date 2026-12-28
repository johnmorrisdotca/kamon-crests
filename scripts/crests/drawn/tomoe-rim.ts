import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { arcTo, carveWhere, circleCircle, DEG, nearest, onCircle, onPage, reversedRun, seg, shortArc, toPath, touch, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";
import { C0, CX, CY, R } from "../../construct/geo.ts";

interface TomoeRimProfile {
  count: 2 | 3;
  rimAngle: number;
  head: Circle;
  tailRadius: number;
  paperTip: number;
}

const rim: Circle = { c: [0, 0], r: 100 };

// These left-handed impressions are in reflected coordinates. The builder mirrors them back onto the page.
// 11 R2 C2 丸に三ッともゑ. The ring is struck separately from the commas.
export const ringedThreeTomoe: TomoeRimProfile = {
  count: 3, rimAngle: 46, head: { c: [2, 47], r: 36 }, tailRadius: 73, paperTip: -12,
};

// 11 R3 C1 左二ッともゑ, with the two spans made exactly equal.
export const leftTwoTomoe: TomoeRimProfile = {
  count: 2, rimAngle: 47, head: { c: [0, 40], r: 40 }, tailRadius: 71, paperTip: -52,
};

// 11 R4 C1 丸に二ッともゑ, with the ring and the white between it and the motif struck separately.
export const ringedTwoTomoe: TomoeRimProfile = {
  count: 2, rimAngle: 46, head: { c: [-4, 40], r: 40 }, tailRadius: 73, paperTip: -28,
};

// The middle unit in 11 L2 C1 板倉ともゑ is the clearest witness for the nine units.
export const itakuraTomoeUnit: TomoeRimProfile = {
  count: 3, rimAngle: 2, head: { c: [-4, 46], r: 36 }, tailRadius: 70, paperTip: 0,
};

/** A shoulder circle containing the head and touching the layout circle at the crown. */
function shoulderAt(crown: V, head: Circle): Circle {
  const normal = vmul(crown, 1 / rim.r);
  const [x, y] = vsub(crown, head.c);
  const r = (x * x + y * y - head.r * head.r) / (2 * (x * normal[0] + y * normal[1] - head.r));

  return { c: vadd(crown, vmul(normal, -r)), r };
}

/** Build one measured comma and turn it in place, keeping the rim and both sides of the taper tangent. */
export function tomoeRimBuild(c: Builder, profile: TomoeRimProfile, mirror: boolean, reach = R, at?: V, clockwise = false): void {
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

  const place: Placing = { k: reach / rim.r, mirror, at };
  const pageCentre = onPage(rim.c, place);
  c.guideCircle(pageCentre, reach);
  c.guideSpokes(profile.count, mirror ? -profile.rimAngle : profile.rimAngle, reach, pageCentre);
  const initialGuides = at === undefined ? [shoulder, profile.head, innerTail] : [shoulder, innerTail];
  for (const guide of initialGuides) {
    c.guideCircle(onPage(guide.c, place), guide.r * place.k);
  }
  for (let i = 0; i < profile.count; i++) {
    const placing = { ...place, turn: i * turn };
    if (at !== undefined) {
      // Strike translated heads on the saved guide grid so clockwise order holds when the guides are laid out again.
      const [x, y] = onPage(profile.head.c, placing);
      const centre: V = [Math.round(x * 100) / 100, Math.round(y * 100) / 100];
      c.guideCircle(centre, profile.head.r * place.k);
    }
    c.fill("tomoe", toPath([clockwise ? reversedRun(clockwiseOutline(outline)) : outline], placing));
  }
}

/**
 * A ring, a thin lozenge in it with its corners on the level and upright lines through the middle, and the left three-comma
 * tomoe inside the lozenge. `across` and `high` are the lozenge's half diagonals to the middle of its line.
 */
export function tomoeBishiBuild(c: Builder, ring: number, across: number, high: number, line: number, reach: number, turn: number): void {
  c.precision(3);
  c.ring("ring-thin", R, ring);
  c.guideLine([CX - R, CY], [CX + R, CY]);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideCircle(C0, across);
  c.guideCircle(C0, high);
  const side = Math.hypot(across, high);
  const fromSide = ([x, y]: V): number => (Math.abs(x) * high + Math.abs(y) * across - across * high) / side;
  const edges = [-1, 1].flatMap((d) => {
    const [a, b] = [across + (d * line * side) / (2 * high), high + (d * line * side) / (2 * across)];

    return [seg([-2 * a, -b], [a, 2 * b]), seg([2 * a, -b], [-a, 2 * b]), seg([-2 * a, b], [a, -2 * b]), seg([2 * a, b], [-a, -2 * b])];
  });
  c.fill("diamond", toPath(carveWhere(edges, (p) => Math.abs(fromSide(p)) <= line / 2), { k: 1 }));
  // The commas turned `turn` degrees clockwise on the page: the profile's head and rim point turned together.
  const head = ringedThreeTomoe.head;
  const a = -turn * DEG;
  const turned = { ...ringedThreeTomoe, rimAngle: ringedThreeTomoe.rimAngle + turn, head: { ...head, c: [head.c[0] * Math.cos(a) - head.c[1] * Math.sin(a), head.c[0] * Math.sin(a) + head.c[1] * Math.cos(a)] as V } };
  tomoeRimBuild(c, turned, true, reach);
}
