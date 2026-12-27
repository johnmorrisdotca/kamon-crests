import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carveWhere, inside, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const rectangle = (x: number, y: number): Region => [
  seg([-x, y], [x, y]), seg([x, y], [x, -y]), seg([x, -y], [-x, -y]), seg([-x, -y], [-x, y]),
];

const lozenge = (x: number, y: number): Region => [
  seg([0, y], [x, 0]), seg([x, 0], [0, -y]), seg([0, -y], [-x, 0]), seg([-x, 0], [0, y]),
];

export const futatsuKakuChigaiBuild = (c: Builder): void => {
  const outer = rectangle(88, 36);
  const inner = rectangle(73, 25);
  const diamond = lozenge(70.5, 66);
  const opening = lozenge(54.5, 66 * 54.5 / 70.5);
  const gap = 1.5;
  const margin = gap * Math.hypot(70.5, 66) / 66;
  const wide = lozenge(70.5 + margin, 66 * (70.5 + margin) / 70.5);
  const narrow = lozenge(54.5 - margin, 66 * (54.5 - margin) / 70.5);
  const raised = rectangle(88, 36 + gap);
  const lowered = rectangle(73, 25 - gap);
  const above = ([x, y]: V): boolean => x * y < 0;
  const flat = carveWhere([...outer, ...inner, ...wide, ...narrow],
    (p) => inside(outer, p) && !inside(inner, p) && !(above(p) && inside(wide, p) && !inside(narrow, p)));
  const tilted = carveWhere([...diamond, ...opening, ...raised, ...lowered],
    (p) => inside(diamond, p) && !inside(opening, p) && !(!above(p) && inside(raised, p) && !inside(lowered, p)));

  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 66);
  c.guideCircle(C0, 70.5);
  c.guideSpokes(4);
  c.guidePath(toPath([wide, narrow, raised, lowered], { k: 1 }));
  c.fill("square-frame", toPath(flat.map(clockwiseOutline), { k: 1 }), "evenodd");
  c.fill("square-frame", toPath(tilted.map(clockwiseOutline), { k: 1 }), "evenodd");
};
