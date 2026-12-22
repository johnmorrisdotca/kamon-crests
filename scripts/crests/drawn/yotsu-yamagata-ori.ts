// Four ruled mountain bands woven in two pairs, from frame 28 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { bandEdge, carve, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, CX, CY, R } from "../../construct/geo.ts";

export const YOTSU_YAMAGATA_ORI = { width: 93, height: 83, band: 19, white: 2, slope: 1.05, end: 75 } as const;

const outline = (points: V[]): Region => points.map((point, index) => seg(point, points[(index + 1) % points.length]));

// The band that passes over, widened by a white line on either long side: each of the two is ruled once, on its centreline.
const over = (points: V[], rise: number): Region =>
  outline(points).map((edge, index) => {
    if (edge.t !== "L" || index % 2 === 1) return edge;
    const lift = index === 0 ? rise / 2 : -rise / 2;

    return bandEdge(edge, seg([edge.a[0], edge.a[1] + lift], [edge.b[0], edge.b[1] + lift]), YOTSU_YAMAGATA_ORI.white, 1);
  });

export const yotsuYamagataOriBuild = (c: Builder): void => {
  const s = YOTSU_YAMAGATA_ORI;
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, s.width);
  c.guideCircle(C0, s.height);
  const outerSlope = s.height / s.width;
  const outerInner = s.width - (s.band * Math.hypot(1, outerSlope)) / outerSlope;
  c.guideCircle(C0, outerInner);
  c.guideCircle(C0, outerSlope * outerInner);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideLine([CX - R, CY], [CX + R, CY]);
  const seam = s.white / 2;
  const outer = outline([[-s.width, 0], [-seam, outerSlope * (s.width - seam)], [-seam, outerSlope * (outerInner - seam)], [-outerInner, 0], [-seam, -outerSlope * (outerInner - seam)], [-seam, -outerSlope * (s.width - seam)]]);
  const middleInner = (s.band * Math.hypot(1, s.slope)) / s.slope;
  const endOut = R / Math.hypot(1, s.slope);
  const middle = outline([[-endOut, s.slope * endOut], [0, 0], [-endOut, -s.slope * endOut], [-s.end, -s.slope * (s.end - middleInner)], [-middleInner, 0], [-s.end, s.slope * (s.end - middleInner)]]);

  const middleRise = s.white * Math.hypot(1, s.slope);
  const middleOver = over([[-90, s.slope * (90 - middleInner) - middleRise], [-5, s.slope * (5 - middleInner) - middleRise], [-5, s.slope * 5 + middleRise], [-90, s.slope * 90 + middleRise]], middleRise);
  const outerRise = s.white * Math.hypot(1, outerSlope);
  const outerOver = over([[-90, -outerSlope * (s.width - 90) - outerRise], [-5, -outerSlope * (s.width - 5) - outerRise], [-5, -outerSlope * (outerInner - 5) + outerRise], [-90, -outerSlope * (outerInner - 90) + outerRise]], outerRise);

  for (const turn of [0, 180]) {
    c.fill("mountain", toPath(carve([outer], [middleOver]), { k: 1, turn }));
    c.fill("mountain", toPath(carve([middle], [outerOver]), { k: 1, turn }));
  }
};
