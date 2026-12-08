import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, disc, mirrored, onCircle, reversedRun, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/** 太田うり, frame 28 R r3c3. The original cell's pixels are measured from the flower's heart. */
export function otaMokkoBuild(c: Builder): void {
  const lobe = carve([disc([0, 97], 57)], [disc([0, 42], 72)]).map(reversedRun);
  const bandCentre: V = [0, 56];
  const bandRadius = 43;
  const bandEnd = 22 * DEG;
  const bandWidth = 8;
  const curl = onCircle(bandCentre, bandRadius - 2, bandEnd);
  const band = carve([
    thickArc(bandCentre, bandRadius, bandWidth, bandEnd, Math.PI - bandEnd),
    disc(curl, 7),
    disc([-curl[0], curl[1]], 7),
  ], []).map(reversedRun);

  // The upright petal has a pointed middle crown and two low, turned-out points at its shoulders.
  const half = [
    bowedArc([0, 83], [12, 63], 3),
    bowedArc([12, 63], [25, 72], 1.5),
    bowedArc([25, 72], [24, 49], 2.5),
    bowedArc([24, 49], [4, 14], 3),
    bowedArc([4, 14], [0, 13], 0.4),
  ];
  const petal: Region = [...half, ...reversedRun(half.map(mirrored))];
  const vein: Region = [bowedArc([0, 18], [0, 47], 4), bowedArc([0, 47], [0, 18], 4)];

  c.precision(3);
  c.guideCircle(C0, R);
  const k = R / 154;
  for (let i = 0; i < 5; i += 1) {
    const placing = { k, turn: 72 * i };
    c.group(() => {
      c.fill("quince-lobes", toPath(lobe, placing));
      c.fill("quince-lobes", toPath(band, placing));
      c.fill("karahana", toPath([petal, vein], placing), "evenodd");
    });
  }
  const heart = arcA([0, 0], 13, Math.PI / 2, -3 * Math.PI / 2);
  c.fill("karahana", toPath([[heart]], { k }));
}
