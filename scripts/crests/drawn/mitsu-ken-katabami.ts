import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carve, circleCircle, disc, lineCircle, mirrored, nearest, reversedRun, seg, shortArc, toPath, type Region, type V } from "../../construct/compass.ts";
import { C0, turn } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

const origin: V = [0, 0];
const turns = [0, 120, 240];

export const mitsuKenKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const rim = disc(origin, 96);
  const field = disc(origin, 93.5);
  const lobe: V = [17.5, 44];
  const root: V = [17, 83];
  const shoulder: V = [46, 44];
  const half: Region = [
    arcTo({ c: lobe, r: 28.5 }, [0, 44 - Math.sqrt(28.5 ** 2 - 17.5 ** 2)], shoulder, true),
    bowedArc(shoulder, root, -5),
    seg(root, [0, 96]),
  ];
  const leaf = [...half, ...reversedRun(half.map(mirrored))];
  const sepal: Region = [
    seg([0, 51], [10, 60]), seg([10, 60], [3, 73]), seg([3, 73], [3, 80]),
    seg([3, 80], [-3, 80]), seg([-3, 80], [-3, 73]), seg([-3, 73], [-10, 60]), seg([-10, 60], [0, 51]),
  ];
  const head = carve([leaf], [disc([0, 96], 22), sepal]);
  const heart = nearest(circleCircle(origin, 91.5, [0, 96], 20), [20, 90]);
  const cap: Region = [
    shortArc({ c: origin, r: 91.5 }, [-heart[0], heart[1]], heart),
    arcTo({ c: [0, 96], r: 20 }, heart, [-heart[0], heart[1]], false),
  ];
  // In the sword's frame the two neighbouring lobes sit 60° to either side.
  const flank = turn([-lobe[0], lobe[1]], -60, origin);
  const gap = 30.5;
  const neck: V = [8, 62];
  const end = nearest(lineCircle(neck, [lobe[0], neck[1]], flank, gap), neck);
  const foot = nearest(circleCircle(flank, gap, [-flank[0], flank[1]], gap), neck);
  const right: Region = [
    bowedArc([0, 91.5], neck, 2), seg(neck, end), shortArc({ c: flank, r: gap }, end, foot),
  ];
  const blade = [...right, ...reversedRun(right.map(mirrored))];
  c.guideCircle(C0, 96);
  c.fill("wood-sorrel", toPath([rim, field].map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const turn of turns) c.fill("wood-sorrel", toPath([...head, cap].map(clockwiseOutline), { k: 1, turn }), "evenodd");
  for (const turn of turns) c.fill("sword", toPath([blade], { k: 1, turn: turn + 60 }));
};
