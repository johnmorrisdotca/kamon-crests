// Four ruled mountain bands woven in two pairs, from frame 28 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export const YOTSU_YAMAGATA_ORI = { height: 86, band: 19.5, white: 2, slope: 1.05, ends: [68.5, 77.5] } as const;

const outline = (points: V[]): Region => points.map((point, index) => seg(point, points[(index + 1) % points.length]));

export const yotsuYamagataOriBuild = (c: Builder): void => {
  const s = YOTSU_YAMAGATA_ORI;
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, s.height);
  const outerSlope = s.height / R;
  const outerInner = R - (s.band * Math.hypot(1, outerSlope)) / outerSlope;
  const seam = s.white / 2;
  const outer = outline([[-R, 0], [-seam, outerSlope * (R - seam)], [-seam, outerSlope * (outerInner - seam)], [-outerInner, 0], [-seam, -outerSlope * (outerInner - seam)], [-seam, -outerSlope * (R - seam)]]);
  const middleInner = (s.band * Math.hypot(1, s.slope)) / s.slope;
  const [endOut, endIn] = s.ends;
  const middle = outline([[-endOut, s.slope * endOut], [0, 0], [-endOut, -s.slope * endOut], [-endIn, -s.slope * (endIn - middleInner)], [-middleInner, 0], [-endIn, s.slope * (endIn - middleInner)]]);

  const middleRise = s.white * Math.hypot(1, s.slope);
  const middleOver = outline([[-90, s.slope * (90 - middleInner) - middleRise], [-5, s.slope * (5 - middleInner) - middleRise], [-5, s.slope * 5 + middleRise], [-90, s.slope * 90 + middleRise]]);
  const outerRise = s.white * Math.hypot(1, outerSlope);
  const outerOver = outline([[-90, -outerSlope * (R - 90) - outerRise], [-5, -outerSlope * (R - 5) - outerRise], [-5, -outerSlope * (outerInner - 5) + outerRise], [-90, -outerSlope * (outerInner - 90) + outerRise]]);

  for (const turn of [0, 180]) {
    c.fill("mountain", toPath(carve([outer], [middleOver]), { k: 1, turn }));
    c.fill("mountain", toPath(carve([middle], [outerOver]), { k: 1, turn }));
  }
};
