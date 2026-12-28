import type { Builder } from "../../construct/builder.ts";
import { arcTo, mirrored, reversedRun, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export const tayuKakuBuild = (c: Builder): void => {
  const x = R * 4 / 5;
  const y = R * 3 / 5;
  const outside: Region = [
    seg([-x, y], [x, y]), seg([x, y], [x, -y]), seg([x, -y], [-x, -y]), seg([-x, -y], [-x, y]),
  ];
  const right: Region = [
    arcTo({ c: [33, 24], r: 10 }, [33, 34], [43, 24], false),
    arcTo({ c: [43, 16], r: 8 }, [43, 24], [51, 16], false),
    seg([51, 16], [51, -16]),
  ];
  const upper = [...reversedRun(right.slice(0, 2).map(mirrored)), seg([-33, 34], [33, 34]), ...right];
  const opening = [...upper, ...upper.map((piece) => rotated(piece, Math.PI))];

  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(4, Math.atan2(x, y) * 180 / Math.PI);
  c.guideSpokes(4, -Math.atan2(x, y) * 180 / Math.PI);
  c.fill("square-frame", toPath([outside, opening], { k: 1 }), "evenodd");
};
