// むかふ梅くづし, 1892 crest book, frame 25, right page, third row, first column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, carveWhere, circleThrough, disc, inside, mirrored, reversedRun, rotated, seg, shortArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const middle: V = [0, 0];
const station = (radius: number, turn: number): V => [radius * Math.sin(turn * DEG), radius * Math.cos(turn * DEG)];
const bow = (from: V, to: V, radius: number, hint: V) => shortArc(circleThrough(from, to, radius, hint), from, to);

const petalTip: V = [0, 96];
const notch = station(59.1, 36);
const outerSide = [bow(petalTip, notch, 78, [-43, 40])];
const petalEdge = [...reversedRun(outerSide.map(mirrored)), ...outerSide];

const innerTip: V = [0, 86.3];
const insideRoot: V = [25.6, 37.8];
const paperSide = [bow(innerTip, insideRoot, 73, [-46, 35]), seg(insideRoot, middle)];
const petalPaper = [...paperSide, ...reversedRun(paperSide.map(mirrored))];
const turnPetals = (region: Region): Region[] =>
  Array.from({ length: 5 }, (_, i) => region.map((piece) => rotated(piece, -i * 72 * DEG)));

const heartRadius = 13.25;
const centreRadius = 49.4;
const stamenWidth = 1.45;

/** Five pointed frames meet the round face of the blossom. Its rays stand in thirty-two equal stations. */
export function mukoUmeKuzushiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const outline = turnPetals(petalEdge).flat();
  const openings = turnPetals(petalPaper);
  const centre = disc(middle, centreRadius);
  const seatRadius = centreRadius - .4;
  const crown = carveWhere(
    [...outline, ...disc(middle, seatRadius), ...openings.flat()],
    (p) => inside(outline, p) && vdist(middle, p) > seatRadius && !openings.some((opening) => inside(opening, p)),
  );
  const stamens = Array.from({ length: 32 }, (_, i) => {
    const turn = i * 360 / 32;
    const tip = station(40, turn);
    return [thickSeg(station(11.65, turn), tip, stamenWidth), disc(tip, stamenWidth / 2)];
  }).flat();
  const face = carve([centre], [disc(middle, heartRadius), ...stamens]);

  c.fill("plum", toPath(crown, { k: 1 }), "evenodd");
  c.group(() => {
    c.fill("plum", toPath(face, { k: 1 }), "evenodd");
    c.fill("plum", toPath([disc(middle, 1.8)], { k: 1 }));
  });
}
