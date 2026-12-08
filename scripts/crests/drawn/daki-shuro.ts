// だきしゆろ, frame 42, left page, fourth row, third cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, mirrored, reversedRun, seg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 175, 165 - y];
const curve = (a: V, middle: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (middle[0] - a[0]) - dx * (middle[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};

export function dakiShuroBuild(c: Builder): void {
  c.precision(3);
  const place = { k: 0.608 };
  const fill = (loops: Region[]): void => c.fill("palm", toPath(loops, place), "evenodd");
  // The upper blades are longer, and the six tips on either side are read separately before mirroring.
  const blades: [V, V, V, V, V, V, V][] = [
    [[98, 290], [25, 164], [150, 14], [160, 21], [147, 36], [43, 167], [104, 286]],
    [[106, 286], [64, 164], [158, 57], [166, 64], [149, 77], [76, 168], [112, 282]],
    [[114, 282], [78, 185], [157, 89], [166, 94], [153, 109], [91, 185], [119, 278]],
    [[120, 279], [91, 199], [158, 123], [167, 126], [151, 140], [103, 201], [124, 275]],
    [[124, 275], [107, 205], [156, 155], [168, 157], [154, 171], [119, 205], [128, 273]],
    [[128, 273], [119, 222], [160, 185], [172, 187], [155, 203], [134, 228], [131, 271]],
  ];
  const left = blades.map(([foot, outer, tip, cap, innerTip, inner, heel]) => [
    curve(foot, outer, tip), curve(tip, cap, innerTip), curve(innerTip, inner, heel),
    seg(at(heel), at(foot)),
  ]);
  const leftFoot: Region = [
    curve([98, 289], [135, 307], [173, 313]),
    seg(at([173, 313]), at([173, 305])),
    curve([173, 305], [147, 299], [131, 271]),
    seg(at([131, 271]), at([98, 289])),
  ];
  const right = [...left, leftFoot].map((loop) => reversedRun(loop.map(mirrored)));
  for (const loop of right) fill([loop]);
  for (const loop of [...left, leftFoot]) fill([loop]);
}
