// ひらきさきききやう, frame 40 L r2c2. Five outer petals open around a folded middle and curved stem.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, reversedRun, thickArc } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const petal = measuredBoundary([0, 92], [
  [[24, 81], [38, 61]], [[35, 52], [31, 45]], [[20, 31], [12.5, 20]],
  [[7, 16], [0, 15]], [[-7, 16], [-12.5, 20]], [[-20, 31], [-31, 45]],
  [[-35, 52], [-38, 61]], [[-24, 81], [0, 92]],
]);

const middle = measuredBoundary([0, 38], [
  [[7, 33], [17, 24]], [[26, 25], [34, 19]], [[32, 14], [29, 8]],
  [[27, 0], [22, -1]], [[20, -9], [23, -13]], [[12, -13], [8, -7]],
  [[10, -25], [19, -31]], [[8, -29], [4, -24]], [[2, -11], [-7, -3]],
  [[-8, -12], [-22, -15]], [[-19, -9], [-16, -3]], [[-26, 3], [-36, 10]],
  [[-29, 12], [-25, 19]], [[-16, 22], [-10, 24]], [[-4, 33], [0, 38]],
]);

const fold = bowedArc([-16, 10], [5, -22], 3);

export function hirakisakiKikyoBuild(c: Builder): void {
  c.guideCircle(C0, R);
  c.guideSpokes(5);
  layerParts(c, () => {
    for (const turn of [0, 72, 144, 216, 288]) {
      fillPart(c, "bellflower", [reversedRun(petal)], { k: 1, turn });
    }
    const cut = fold.t === "A" ? thickArc(fold.c, fold.r, 2.1, Math.min(fold.a0, fold.a1), Math.max(fold.a0, fold.a1)) : [];
    fillPart(c, "bellflower", carve([middle], [cut]), { k: 1 }, 1.7);
  }, true);
}
