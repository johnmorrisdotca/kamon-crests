// Chrysanthemum constructions measured from the 1892 book, in a plane with y up.
import { RING_GAP, RING_WEIGHT } from "../../construct/builder.ts";
import type { Builder, RingKind } from "../../construct/builder.ts";
import { arcA, arcTo, bandEdge, carve, circleThrough, DEG, disc, mirrored, moved, onCircle, onPage, reversed, rotated, seg, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

const CENTRE: V = [0, 0];

const at = (r: number, direction: number): V => [r * Math.sin(direction * DEG), r * Math.cos(direction * DEG)];
const mirror = ([x, y]: V): V => [-x, y];

/** The rounded tip is the circle tangent to both sides of a petal's sector. */
export const chrysanthemumPetal = (base: number, reach: number, halfAngle: number, gap = 0.9): { region: Region; cap: Circle } => {
  const angle = halfAngle * DEG;
  const sin = Math.sin(angle);
  const centre = (reach + gap) / (1 + sin);
  const cap: Circle = { c: [0, centre], r: centre * sin - gap };
  const shoulder = onCircle(cap.c, cap.r, -angle);
  const foot = at(base, halfAngle - Math.asin(gap / base) / DEG);
  const region = [
    seg(foot, shoulder), arcTo(cap, shoulder, mirror(shoulder), true),
    seg(mirror(shoulder), mirror(foot)), shortArc({ c: CENTRE, r: base }, mirror(foot), foot),
  ];
  return { region, cap };
};

const riverBend = (from: number, to: number, right: number, left: number, top: number, middle: number, bottom: number, w: number): Region => {
  const upper: V = [right, (top + middle) / 2];
  const lower: V = [left, (middle + bottom) / 2];
  const upperRadius = (top - middle) / 2;
  const lowerRadius = (middle - bottom) / 2;
  return [
    seg([from, top + w], [right, top + w]),
    arcTo({ c: upper, r: upperRadius + w }, [right, top + w], [right, middle - w], false),
    seg([right, middle - w], [left, middle - w]),
    arcTo({ c: lower, r: lowerRadius - w }, [left, middle - w], [left, bottom + w], true),
    seg([left, bottom + w], [to, bottom + w]),
    arcTo({ c: [to, bottom], r: w }, [to, bottom + w], [to, bottom - w], false),
    seg([to, bottom - w], [left, bottom - w]),
    arcTo({ c: lower, r: lowerRadius + w }, [left, bottom - w], [left, middle + w], false),
    seg([left, middle + w], [right, middle + w]),
    arcTo({ c: upper, r: upperRadius - w }, [right, middle + w], [right, top - w], true),
    seg([right, top - w], [from, top - w]),
    arcTo({ c: [from, top], r: w }, [from, top - w], [from, top + w], false),
  ];
};

/** The innermost return on the lower side starts behind the crossings and straightens to the right. */
const riverCorner = (centre: V, radius: number, halfWidth: number, end: number): Region => {
  const [x, y] = centre;
  const outer = { c: centre, r: radius + halfWidth };
  const inner = { c: centre, r: radius - halfWidth };
  const outerBottom: V = [x, y - outer.r];
  const innerBottom: V = [x, y - inner.r];
  return [
    arcTo(outer, [x - outer.r, y], outerBottom, true), seg(outerBottom, [end, outerBottom[1]]),
    seg([end, outerBottom[1]], [end, innerBottom[1]]), seg([end, innerBottom[1]], innerBottom),
    arcTo(inner, innerBottom, [x - inner.r, y], false), seg([x - inner.r, y], [x - outer.r, y]),
  ];
};

export const kikuSuiBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const flower: Placing = { at: [0, 2 * k], k };
  const petal = chrysanthemumPetal(13, 70, 10);
  const angles = [-80, -60, -40, -20, 0, 20, 40, 60, 80];
  const heart = [arcTo({ c: CENTRE, r: 10 }, [10, 0], [-10, 0], true), seg([-10, 0], [10, 0])];
  const farBend = riverBend(-88, 89, 65, -31, -6, -34, -68, 4.3);
  const nearBend = riverBend(-97, -46, 11, -72, -22, -40, -60, 4.0);
  const outerGap = riverBend(-88, 89, 65, -31, -6, -34, -68, 6.0);
  const innerGap = riverBend(-97, -46, 11, -72, -22, -40, -60, 5.7);
  const innerBend = thickArc([24, -20], 12, 7, -84 * DEG, 84 * DEG);
  const lowerReturn = riverCorner([-12, -41], 12, 3.5, 97);
  const ribbons = [
    farBend,
    ...carve([nearBend], [outerGap]),
    ...carve([innerBend], [outerGap, innerGap]),
    ...carve([lowerReturn], [outerGap, innerGap]),
  ];

  c.guideCircle([100, 100], 96);
  for (const r of [70, 13, 10]) c.guideCircle(onPage(CENTRE, flower), r * k);
  for (const turn of angles) c.guideCircle(onPage(petal.cap.c, { ...flower, turn }), petal.cap.r * k);
  for (const ribbon of ribbons) {
    for (const piece of ribbon) {
      if (piece.t === "A") c.guideCircle(onPage(piece.c, { k }), piece.r * k);
    }
  }
  c.group(() => {
    for (const turn of angles) c.fill("chrysanthemum", toPath([petal.region], { ...flower, turn }));
  });
  c.fill("chrysanthemum", toPath([heart], flower));
  for (const ribbon of ribbons) c.fill("wave", toPath([ribbon], { k }));
};
/** Divide the flower into sixteen equal sectors; strike each of the tip circles on its own spoke. */
const sixteenPetals = (c: Builder, k: number, base: number, turns: number[], reaches: number[]): Region[][] => {
  const petals = reaches.map((reach) => chrysanthemumPetal(base, reach, 11.25));
  turns.forEach((turn, i) => {
    const { cap } = petals[i];
    c.guideCircle(onPage(cap.c, { k, turn }), cap.r * k);
  });
  return petals.map(({ region }) => [region]);
};

export const uraGikuBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const turns = Array.from({ length: 16 }, (_, i) => 11.25 + 22.5 * i);
  // The short stalk bends around a compass centre offset from the flower's vertical axis.
  const calyx = Array.from({ length: 12 }, (_, i) => at(i % 2 === 0 ? 19 : 13, 30 * i));
  const sepals = calyx.map((point, i) => {
    const next = calyx[(i + 1) % calyx.length];
    const edge = circleThrough(point, next, 18, CENTRE);
    return shortArc(edge, point, next);
  });
  const stalkCentre: V = [17, -23];
  const stalk = thickArc(stalkCentre, 16.5, 5, 132 * DEG, 224 * DEG);
  const clearance = thickArc(stalkCentre, 16.5, 10, 126 * DEG, 231 * DEG);
  for (const r of [100, 24, 19, 13]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, 0, reach);
  const petals = sixteenPetals(c, k, 24, turns, turns.map(() => 100));
  c.guideCircle(onPage(stalkCentre, { k }), 19 * k);
  c.guideCircle(onPage(stalkCentre, { k }), 14 * k);
  c.group(() => petals.forEach((petal, i) => {
    const turned = petal.map((loop) => loop.map((piece) => rotated(piece, -turns[i] * DEG)));
    c.fill("chrysanthemum", toPath(carve(turned, [clearance]), { k }));
  }));
  c.fill("chrysanthemum", toPath(carve([sepals, stalk], []), { k }));
};

/** 菊菱's sixteen tips, from the top clockwise, the side petal set at 100. */
const KIKU_BISHI_REACHES = [80, 76, 76, 86, 100, 86, 76, 76, 80, 76, 76, 86, 100, 86, 76, 76];

export const kikuBishiBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const turns = Array.from({ length: 16 }, (_, i) => 22.5 * i);
  for (const r of [100, 13, 10]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, 11.25, reach);
  const petals = sixteenPetals(c, k, 13, turns, KIKU_BISHI_REACHES);
  c.group(() => petals.forEach((petal, i) => c.fill("chrysanthemum", toPath(petal, { k, turn: turns[i] }))));
  c.fill("chrysanthemum", toPath([disc(CENTRE, 10)], { k }));
};

/** A petal set in by `w` for its outline: its tip on the same compass centre `w` shorter, its sides ruled `w` further in, its foot on a circle `w` further out, or, where the petal is too narrow for two lines, `w` beyond where its two inner sides meet, so the narrow foot is solid. */
const insetPetal = (base: number, reach: number, halfAngle: number, w: number): Region => {
  const gap = 0.9 + w;
  return chrysanthemumPetal(Math.max(base + w, gap / Math.sin(halfAngle * DEG) + w), reach - w, halfAngle, gap).region;
};

/** A petal in outline: the band between the petal and the petal set in by `w`. */
const outlinedPetal = (base: number, reach: number, halfAngle: number, w: number): Region[] =>
  carve([chrysanthemumPetal(base, reach, halfAngle).region], [insetPetal(base, reach, halfAngle, w)]);

/** 菊菱 in outline: each of its sixteen petals and its round centre drawn as a line `w` wide, at the petals' own lengths. */
export const kageKikuBishiBuild = (c: Builder, reach: number, w: number): void => {
  c.precision(3);
  const k = reach / 100;
  const line = w / k;
  const turns = Array.from({ length: 16 }, (_, i) => 22.5 * i);
  for (const r of [100, 13, 10]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, 11.25, reach);
  c.group(() => turns.forEach((turn, i) => c.fill("chrysanthemum", toPath(outlinedPetal(13, KIKU_BISHI_REACHES[i], 11.25, line), { k, turn }))));
  c.fill("chrysanthemum", toPath(carve([disc(CENTRE, 10)], [disc(CENTRE, 10 - line)]), { k }));
};

export const jurokuUragikuBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const turns = Array.from({ length: 16 }, (_, i) => 11.25 + i * 22.5);
  for (const r of [100, 25, 22, 9, 4]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, 0, reach);
  const main = sixteenPetals(c, k, 25, turns, turns.map(() => 100));
  const calyx = chrysanthemumPetal(6.9, 21, 22.5);
  for (let turn = 0; turn < 360; turn += 45) c.guideCircle(onPage(calyx.cap.c, { k, turn }), calyx.cap.r * k);
  c.group(() => main.forEach((petal, i) => c.fill("chrysanthemum", toPath(petal, { k, turn: turns[i] }))));
  c.group(() => {
    for (let turn = 0; turn < 360; turn += 45) c.fill("chrysanthemum", toPath([calyx.region], { k, turn }));
  });
  c.fill("chrysanthemum", toPath([disc(CENTRE, 4)], { k }));
};

/** Two circles through the tip and foot, with the compass centre of each on the perpendicular bisector. */
export const pointedPetal = (base: number, reach: number, halfWidth: number): Region => {
  const from: V = [0, base];
  const tip: V = [0, reach];
  const halfLength = (reach - base) / 2;
  const radius = (halfLength * halfLength + halfWidth * halfWidth) / (2 * halfWidth);
  const right = circleThrough(from, tip, radius, [-radius, base + halfLength]);
  const left: Circle = { c: mirror(right.c), r: radius };
  return [shortArc(right, from, tip), shortArc(left, tip, from)];
};

const positioned = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

export const yaeUragikuBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const main = pointedPetal(17, 100, 10.5);
  const back = pointedPetal(17, 96, 9.6);
  const hub = carve([disc(CENTRE, 20), ...Array.from({ length: 6 }, (_, i) => disc(at(17, i * 60), 7))], []);
  const leaves = Array.from({ length: 8 }, (_, i) => positioned(main, 11.25 + i * 45));
  const rear = Array.from({ length: 8 }, (_, i) => positioned(back, 33.75 + i * 45));
  const frontGaps = Array.from({ length: 8 }, (_, i) => positioned(pointedPetal(15, 101, 12.6), 11.25 + i * 45));
  for (const r of [100, 96, 27, 17]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, 0, reach);
  for (const petal of rear) c.fill("chrysanthemum", toPath(carve([petal], frontGaps), { k }));
  for (const petal of leaves) c.fill("chrysanthemum", toPath(carve([petal], [disc(CENTRE, 25)]), { k }));
  c.fill("chrysanthemum", toPath(hub, { k }));
};

export const uraKikuBishiBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const lengths = [80, 74, 66, 65, 100, 65, 66, 74, 80, 74, 66, 65, 100, 65, 66, 74];
  const stalkCentre: V = [17, -23];
  const stalk = thickArc(stalkCentre, 16.5, 5.5, 132 * DEG, 232 * DEG);
  const crown = carve([disc(CENTRE, 15.8), ...Array.from({ length: 5 }, (_, i) => disc(at(15, 72 * i), 6))], []);
  const centre = carve([...crown, stalk], []);
  const separation = [disc(CENTRE, 24), thickArc(stalkCentre, 16.5, 10, 125 * DEG, 239 * DEG)];
  for (const r of [100, 80, 24, 15]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, 0, reach);
  lengths.forEach((tip, i) => {
    const petal = positioned(pointedPetal(14, tip, tip * 0.087), i * 22.5);
    c.fill("chrysanthemum", toPath(carve([petal], separation), { k }));
  });
  c.fill("chrysanthemum", toPath(centre, { k }));
};

const scalePiece = (piece: Piece, k: number): Piece => {
  const scale = ([x, y]: V): V => [x * k, y * k];
  return piece.t === "L" ? seg(scale(piece.a), scale(piece.b)) : arcA(scale(piece.c), piece.r * k, piece.a0, piece.a1);
};

export const mitsuKikuBishiBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const centres: V[] = [[0, 42], [34, -23], [-34, -23]];
  const directions = [0, 108, -108];
  const top = [71, 70, 81, 91, 100, 91, 81, 70];
  const lower = [87, 82, 85, 94, 100, 94, 85, 82];
  c.guideCircle([100, 100], 96);
  for (const centre of centres) {
    const place = { at: [centre[0] * k, centre[1] * k] as V, k };
    for (const radius of [54, 7, 5.5]) c.guideCircle(onPage(CENTRE, place), radius * k);
  }
  centres.forEach((centre, i) => c.group(() => {
    const axis = directions[i];
    const scale = i === 0 ? 0.62 : 0.54;
    const neighbours = centres.filter((other) => other !== centre).map((other) => {
      const x = other[0] - centre[0];
      const y = other[1] - centre[1];
      const distance = Math.hypot(x, y);
      return { x: x / distance, y: y / distance, room: (distance / 2 - 0.85) / scale };
    });
    const lengths = i === 0 ? top : lower;
    const sin = Math.sin(11.25 * DEG);
    const petals = Array.from({ length: 16 }, (_, j) => {
      const turn = axis + j * 22.5;
      const direction = at(1, turn);
      // The cap's tangent parallel to the division between two flowers must leave a little paper.
      const limit = neighbours.reduce((reach, neighbour) => {
        const toward = direction[0] * neighbour.x + direction[1] * neighbour.y;
        if (toward + sin <= 0) return reach;
        return Math.min(reach, (neighbour.room + 0.9) * (1 + sin) / (toward + sin) - 0.9);
      }, lengths[j % 8]);
      const { region } = chrysanthemumPetal(13, limit, 11.25);
      return positioned(region, turn).map((piece) => moved(scalePiece(piece, scale), centre));
    });
    c.fill("chrysanthemum", toPath(petals, { k }));
    c.fill("chrysanthemum", toPath([disc(centre, 5.5)], { k }));
  }));
};


export const kokonoeGikuBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const petals = [100, 70, 41].map((tip) => chrysanthemumPetal(17, tip, 11.25));
  const [outer, middle, inner] = petals;
  const [centreline] = disc(CENTRE, (17 + 14) / 2);
  // The same ring gap runs between all the inner petal feet and the centre disc.
  bandEdge(inner.region[3], centreline, 0, -1, true);
  const clearances = [middle, inner].map(({ cap }) => disc(cap.c, cap.r + 2.2));
  const bands = [
    carve([outer.region], [disc(CENTRE, 58), clearances[0]]),
    carve([middle.region], [disc(CENTRE, 32), clearances[1]]),
    [inner.region],
  ];
  for (const r of [100, 70, 58, 41, 32, 17, 14]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, 0, reach);
  const sector = bands.flat();
  c.group(() => {
    for (let i = 0; i < 16; i += 1) c.fill("chrysanthemum", toPath(sector, { k, turn: 11.25 + i * 22.5 }));
  });
  const [centre] = disc(CENTRE, 14);
  c.fill("chrysanthemum", toPath([[bandEdge(centre, centreline, 17 - 14, -1, true)]], { k }));
};


export const kokumochiJushiGikuBuild = (c: Builder): void => {
  c.precision(3);
  const step = 360 / 14;
  const petals = chrysanthemumPetal(20, 88, step / 2);
  const openings = Array.from({ length: 14 }, (_, i) => positioned(petals.region, i * step));
  for (const r of [96, 90, 88, 20, 13, 7]) c.guideCircle([100, 100], r);
  c.guideSpokes(14, step / 2, 96);
  for (let i = 0; i < 14; i += 1) c.guideCircle(onPage(petals.cap.c, { k: 1, turn: i * step }), petals.cap.r);
  c.fill("black-disc", toPath([disc(CENTRE, 96), disc(CENTRE, 90)], { k: 1 }), "evenodd");
  c.fill("chrysanthemum", toPath([disc(CENTRE, 90), ...openings, disc(CENTRE, 13), disc(CENTRE, 7)], { k: 1 }), "evenodd");
};

export const kikuIchiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.87;
  const flower: Placing = { k, at: [0, -12 * k] };
  const half = [arcTo({ c: CENTRE, r: 11 }, [11, 0], [-11, 0], true), seg([-11, 0], [11, 0])];
  const lengths = [83, 83, 85, 87, 88, 87, 85, 83, 83];
  const petals = lengths.map((length) => chrysanthemumPetal(13, length, 10));
  const top: V = [78, -15];
  const shoulder: V = [91, -14];
  const turn: V = [98, -29];
  const foot: V = [95, -51];
  const bottom: V = [79, -52];
  const heel: V = [71, -49];
  const edge = [
    seg(top, shoulder), shortArc(circleThrough(shoulder, turn, 24, [75, -31]), shoulder, turn),
    seg(turn, foot), shortArc(circleThrough(foot, bottom, 11, [86, -42]), foot, bottom), seg(bottom, heel),
  ];
  const bar = [seg(mirror(top), top), ...edge, seg(heel, mirror(heel)), ...edge.slice().reverse().map((piece) => reversed(mirrored(piece)))];
  c.guideCircle([100, 100], 96);
  for (const r of [88, 13, 11]) c.guideCircle(onPage(CENTRE, flower), r * k);
  petals.forEach(({ cap }, i) => c.guideCircle(onPage(cap.c, { ...flower, turn: i * 20 - 80 }), cap.r * k));
  c.group(() => petals.forEach(({ region }, i) => c.fill("chrysanthemum", toPath([region], { ...flower, turn: i * 20 - 80 }))));
  c.fill("chrysanthemum", toPath([half], flower));
  c.fill("bar", toPath([bar], { k }));
};

/**
 * 三つ割り菊: three half flowers, their feet at the rim. In the book's thin ring as the cell has it, the petals running into the ring; in
 * another ring each petal stops where the cell's thin ring begins, and the halves are scaled so that circle stands the package's white
 * inside the ring. With `w`, every petal and the half disc at each foot are drawn in outline, a line `w` wide, cut at the thin ring.
 */
export const mitsuWariGikuBuild = (c: Builder, ring: RingKind = "ring-thin", w = 0): void => {
  c.precision(3);
  const foot: V = [0, 85];
  const heart = (inset: number): Region => {
    const r = 12 - inset;
    const x = Math.sqrt(r * r - inset * inset);
    return [arcTo({ c: CENTRE, r }, [x, inset], [-x, inset], true), seg([-x, inset], [x, inset])];
  };
  const reaches = [54, 71, 80, 84, 80, 71, 54];
  const thin = 96 - RING_WEIGHT["ring-thin"];
  const solid: Region[] = [];
  const hollow: Region[] = [];
  reaches.forEach((reach, i) => {
    const angle = 180 + (i - 3) * 180 / 7;
    const direction = at(1, angle);
    const halfAngle = i === 0 || i === 6 ? 8.5 : 90 / 7;
    const sin = Math.sin(halfAngle * DEG);
    // Keep the tangent of each cap behind the line dividing its flower from the next.
    const outward = (Math.abs(direction[0]) - Math.sqrt(3) * direction[1]) / 2;
    const room = Math.sqrt(3) * foot[1] / 2 - 1;
    let limit = Math.min(reach, (room + 0.9) * (1 + sin) / (outward + sin) - 0.9);
    // In another ring the petals stop where the cell's thin ring begins: each tip circle is kept inside that circle, so no petal is cut.
    const tipOut = (length: number): number => {
      const centre = (length + 0.9) / (1 + sin);
      return Math.hypot(foot[0] + direction[0] * centre, foot[1] + direction[1] * centre) + centre * sin - 0.9;
    };
    if (ring !== "ring-thin") while (tipOut(limit) > thin) limit -= 0.5;
    solid.push(positioned(chrysanthemumPetal(15, limit, halfAngle).region, angle));
    if (w > 0) hollow.push(positioned(insetPetal(15, limit, halfAngle, w), angle));
  });
  solid.push(positioned(heart(0), 180));
  if (w > 0) hollow.push(positioned(heart(w), 180));
  const atFoot = (loops: Region[]): Region[] => loops.map((loop) => loop.map((piece) => moved(piece, foot)));
  c.guideCircle([100, 100], 96);
  c.guideSpokes(3, 0, 96);
  const inner = c.ring(ring);
  const outside: Region = [arcA(CENTRE, 200, 0, 2 * Math.PI), arcA(CENTRE, thin, 0, 2 * Math.PI)];
  const half = ring === "ring-thin" && w === 0 ? atFoot(solid) : carve(atFoot(solid), [...atFoot(hollow), outside]);
  const k = ring === "ring-thin" ? 1 : (inner - RING_GAP) / thin;
  for (const turn of [0, 120, 240]) c.fill("chrysanthemum", toPath(half, { k, turn }));
};

export const kikuGurumaBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const k = reach / 100;
  const blade = (span: number, leftRadius: number, rightRadius: number): Region => {
    const foot = at(14, 2 - span / 2);
    const heel = at(14, 2 + span / 2);
    const tip = at(100, -10);
    const left = circleThrough(foot, tip, leftRadius, [140, 45]);
    const right = circleThrough(heel, tip, rightRadius, [-88, 46]);
    return [shortArc(left, foot, tip), shortArc(right, tip, heel), shortArc({ c: CENTRE, r: 14 }, heel, foot)];
  };
  const petal = blade(14, 149, 86);
  // The larger neighbour leaves a narrow white seam through the overlapping inner halves.
  const neighbour = positioned(blade(17, 130, 82), -22.5);
  const ink = carve([petal], [neighbour]);
  c.guideCircle([100, 100], 96);
  for (const r of [100, 14, 12.5]) c.guideCircle([100, 100], r * k);
  c.guideSpokes(16, -10, reach);
  c.group(() => {
    for (let turn = 0; turn < 360; turn += 22.5) c.fill("chrysanthemum", toPath(ink, { k, turn }));
  });
  c.fill("chrysanthemum", toPath([disc(CENTRE, 12.5)], { k }));
};

/** Sixteen chrysanthemum petals around a wide circular opening. */
export const kikuWaBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const scale = reach / 100;
  const opening = 70;
  const turns = Array.from({ length: 16 }, (_, i) => i * 22.5);
  c.guideCircle([100, 100], reach);
  c.guideCircle([100, 100], opening * scale);
  const petals = sixteenPetals(c, scale, opening, turns, turns.map(() => 100));
  c.group(() => {
    turns.forEach((turn, i) => c.fill("chrysanthemum", toPath(petals[i], { k: scale, turn })));
  });
};

export const maruNiFutatsuWariKikuBuild= (c: Builder): void => {
  c.precision(3);
  const reaches = [81, 84, 85, 84, 84, 84, 85, 84, 81];
  const petals = reaches.map((reach) => chrysanthemumPetal(18, reach, 10));
  const heart = [arcTo({ c: CENTRE, r: 15 }, [15, 0], [-15, 0], true), seg([-15, 0], [15, 0])];
  const flowers: Placing[] = [{ at: [13, 19], k: 0.57 }, { at: [-16, -43], k: 0.57 }];

  c.ring("ring-medium");
  for (const flower of flowers) {
    c.guideCircle(onPage(CENTRE, flower), 84 * flower.k);
    c.guideCircle(onPage(CENTRE, flower), 15 * flower.k);
    c.guideLine(onPage([-85, 0], flower), onPage([85, 0], flower));
    const half = petals.map(({ region, cap }, i) => {
      const turn = i * 20 - 80;
      c.guideCircle(onPage(cap.c, { ...flower, turn }), cap.r * flower.k);
      return positioned(region, turn);
    });
    c.fill("chrysanthemum", toPath([...half, heart], flower));
  }
};

export const kaburoYaeGikuBuild= (c: Builder): void => {
  c.precision(3);
  const flower: Placing = { at: [0, 42], k: 1 };
  const frontReaches = [49, 51, 70, 93, 112, 125, 98, 125, 112, 93, 70, 51];
  const rearReaches = [49, 53, 56, 69, 78, 87, 96, 102, 112, 125, 133, 135];
  const foreground = frontReaches.map((reach, i) => positioned(pointedPetal(4.5, reach, Math.min(6.5, reach * 0.084)), i * 30));
  const gaps = frontReaches.map((reach, i) => positioned(pointedPetal(0.8, reach + 2, Math.min(6.5, reach * 0.084) + 1.5), i * 30));
  const hubGap = disc(CENTRE, 13);
  const outer = Array.from({ length: 24 }, (_, i) => {
    const reach = rearReaches[Math.min(i, 23 - i)];
    return positioned(pointedPetal(18, reach, Math.min(7.2, reach * 0.093)), 7.5 + i * 15);
  });

  const hub = onPage(CENTRE, flower);
  c.guideCircle([100, 100], 96);
  for (const radius of [49, 93, 135]) c.guideCircle(hub, radius);
  frontReaches.forEach((reach, i) => c.guideLine(hub, onPage(at(reach, i * 30), flower)));
  c.group(() => outer.forEach((petal) => c.fill("chrysanthemum", toPath(carve([petal], [hubGap, ...gaps]), flower))));
  c.group(() => foreground.forEach((petal) => c.fill("chrysanthemum", toPath([petal], flower))));
};
