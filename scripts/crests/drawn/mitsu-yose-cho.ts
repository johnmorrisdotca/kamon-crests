// 三つ寄せ蝶 from frame 34 L r1c2. Marks are quarter pixels of the frame from the crest's middle, for the upper butterfly, each the mean of the three printed butterflies turned to stand there.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.146;
const p = (x: number, y: number): V => [x * k, -y * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[], width = PAPER): Region[] => stripRun(place(marks), width);
const rule = (x0: number, y0: number, x1: number, y1: number): Region[] => line([[x0, y0, 1], [x1, y1, 1]]);
const eyed = (outline: Region, cuts: Region[], eyes: readonly (readonly [x: number, y: number, r: number])[]): Region[] => [
  ...carve([outline], [...cuts, ...eyes.map(([x, y, r]) => disc(p(x, y), r))]),
  ...eyes.map(([x, y, r]) => disc(p(x, y), r - PAPER)),
];
const feeler = (marks: readonly Mark[]): Region[] => {
  const [x, y] = marks[marks.length - 1];
  return carve([...line(marks, 2.7), disc(p(x, y), 1.35)], []);
};

const tail = shape([
  [-20, -480, 1], [-40, -570], [0, -634], [36, -592, 1], [66, -620], [94, -570], [110, -480, 1],
]);
const hindwing = shape([
  [62, -466, 1], [138, -545], [218, -606], [258, -566, 1], [286, -544], [254, -494], [266, -458], [318, -494], [368, -500], [362, -428], [262, -322, 1], [160, -310], [60, -262, 1], [-10, -225, 1], [0, -340, 1],
]);
const hindInk = carve([hindwing], [
  ...rule(150, -478, 46, -292), ...rule(196, -468, 104, -322), ...rule(234, -436, 160, -334), ...rule(302, -436, 236, -346),
]);
const legs = [
  [[-10, -196], [40, -138], [104, -144], [130, -122]],
  [[74, -290], [84, -188], [162, -184], [198, -160]],
  [[126, -320], [132, -234], [208, -226], [242, -200]],
  [[176, -330], [180, -278], [250, -270], [280, -246]],
] as const;
const legInk = carve(legs.flatMap((leg) => line(leg.map(([x, y]): Mark => [x, y, 1]), 2.6)), []);
const upperFeeler = feeler([[-220, -454, 1], [-340, -478], [-424, -458], [-462, -420], [-436, -386], [-414, -412, 1]]);
const lowerFeeler = feeler([[-110, -128, 1], [-240, -126], [-400, -170], [-460, -178], [-488, -146], [-460, -118], [-444, -142, 1]]);
const farWing = shape([
  [-598, -170, 1], [-562, -252], [-487, -283, 1], [-452, -338], [-348, -389], [-240, -404, 1], [-110, -190, 1], [-110, -152, 1], [-230, -150], [-370, -188], [-480, -210],
]);
const farInk = eyed(farWing, [
  ...line([[-362, -180, 1], [-336, -226], [-300, -250, 1], [-262, -268], [-216, -304, 1]]),
  ...line([[-328, -168, 1], [-306, -204], [-274, -226, 1], [-238, -240], [-190, -278, 1]]),
  ...rule(-214, -226, -130, -186), ...rule(-246, -202, -120, -172), ...rule(-274, -176, -120, -160),
  ...rule(-374, -292, -400, -238), ...rule(-348, -276, -374, -222),
  ...rule(-272, -350, -312, -306), ...rule(-252, -326, -290, -284),
], [[-433, -276, 3.8], [-326, -346, 3.5]]);
const nearWing = shape([
  [-398, -518, 1], [-310, -558], [-212, -552, 1], [-134, -582], [-48, -520, 1], [14, -514], [62, -466, 1], [10, -340], [-10, -180, 1],
  [-142, -180, 1], [-300, -454],
]);
const nearInk = eyed(nearWing, [
  ...line([[-268, -384, 1], [-206, -386], [-148, -374, 1], [-60, -378, 1], [-20, -364], [30, -366, 1]]),
  ...line([[-252, -354, 1], [-202, -356], [-146, -344, 1], [-58, -348, 1], [-20, -334], [20, -336, 1]]),
  ...rule(-180, -322, -130, -190), ...rule(-146, -318, -112, -190), ...rule(-110, -320, -92, -190), ...rule(-72, -322, -70, -190), ...rule(-34, -312, -46, -190),
  ...rule(-264, -452, -206, -462), ...rule(-256, -424, -200, -434),
  ...rule(-149, -446, -91, -446), ...rule(-147, -416, -93, -416),
  ...rule(-36, -424, 18, -420), ...rule(-34, -394, 20, -390),
], [[-234, -504, 4], [-120, -492, 4], [-12, -468, 4]]);
const face = shape([
  [-138, -156], [-112, -204], [-64, -218], [-18, -196], [-4, -150], [-24, -96], [-64, -70], [-60, -46], [-38, -58, 1], [-28, -30], [-58, -6], [-94, -28], [-108, -84],
]);
const faceInk = eyed(face, line([[-112, -122, 1], [-104, -164], [-64, -186], [-24, -160, 1]]), [[-54, -124, 3.8]]);
const farEye = disc(p(-138, -82), 3.5);

const inks = stacked([
  { ink: [tail], edge: tail },
  { ink: legInk },
  { ink: hindInk, edge: hindwing },
  { ink: upperFeeler },
  { ink: farInk, edge: farWing },
  { ink: nearInk, edge: nearWing },
  { ink: lowerFeeler },
  { ink: [farEye, disc(p(-138, -82), 1.9)], edge: farEye },
  { ink: faceInk, edge: face },
], PAPER);

export function mitsuYoseChoBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      for (const ink of inks) c.fill(motif, toPath(ink.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), { k: 1 }), "evenodd");
    });
  }
}
