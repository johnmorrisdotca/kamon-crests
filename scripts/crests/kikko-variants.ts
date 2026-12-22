// Tortoise-shell hexagons with the flower lozenge in them: one, and three in a triangle, and the three in a ring.
import { RING_GAP } from "../construct/builder.ts";
import type { Builder } from "../construct/builder.ts";
import { carveWhere, disc, seg, toPath, vdist, vlen } from "../construct/compass.ts";
import type { Piece, V } from "../construct/compass.ts";
import { C0, R, ngonPoints, polar, poly } from "../construct/geo.ts";
import type { Path, Pt } from "../construct/geo.ts";
import { hanabishiBuild } from "./drawn/hanabishi.ts";
import { mitsuGashiwaBuild } from "./drawn/mitsu-gashiwa.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

const READ_AT = "2026-12-22";

/** A hexagon with a corner up about `at`: `r` is its circumradius. */
const hexAt = (r: number, at: Pt): Path => poly(ngonPoints(6, r, 0, at));

/**
 * A tortoise-shell hexagon about `at` on the page, built from its outside in: a thick band between the circumradii `r[0]` and
 * `r[1]`, a thin line between `r[2]` and `r[3]`, and the flower lozenge inside, its side petals reaching `reach` from the middle.
 */
const kikkoHanabishi = (c: Builder, at: Pt, r: [number, number, number, number], reach: number): void => {
  kikkoShell(c, at, r);
  hanabishiBuild(c, "flower-lozenge", reach, [at[0] - C0[0], C0[1] - at[1]]);
};

/** The tortoise-shell hexagon alone: the thick band between `r[0]` and `r[1]` and the thin line between `r[2]` and `r[3]`. */
const kikkoShell = (c: Builder, at: Pt, r: [number, number, number, number], part = "frame"): void => {
  c.fill(part, hexAt(r[0], at).join(hexAt(r[1], at)), "evenodd");
  c.fill(part, hexAt(r[2], at).join(hexAt(r[3], at)), "evenodd");
};

/**
 * The round flower of the tortoise-shell cells of frame 41 (亀甲 and 三ッきっこう), in its own frame: the centre at (0, 0), y up, a
 * petal's tip at 100. Four petals of one size, each three round lobes on a disc about the centre, the middle lobe the longest;
 * a white line on each diagonal parts two petals, a white bar with a round end lies along each petal from the middle, and the
 * middle is a disc in a white ring.
 */
const SHELL_FLOWER = { lobes: [{ c: [0, 70], r: 30 }, { c: [30, 52], r: 34 }, { c: [-30, 52], r: 34 }] as { c: V; r: number }[], body: 80, hub: 16, bar: [12, 49] };

/** That flower about `at` on the page, a petal's tip `reach` from its middle, its white lines `line` wide on the page. */
const shellFlower = (c: Builder, part: string, at: Pt, reach: number, line: number): void => {
  const k = reach / 100;
  const w = line / k;
  const far = 400;
  const { lobes, body, hub, bar: [barWidth, barTo] } = SHELL_FLOWER;
  const upright = (x: number): Piece => seg([x, -far], [x, far]);
  const slant = (rise: number, off: number): Piece => seg([-far, -far * rise + off * Math.SQRT2], [far, far * rise + off * Math.SQRT2]);
  const petal = carveWhere(
    [
      ...lobes.flatMap((lobe) => disc(lobe.c, lobe.r)), ...disc([0, 0], body), ...disc([0, 0], hub + w),
      slant(1, w / 2), slant(-1, w / 2), upright(barWidth / 2), upright(-barWidth / 2), ...disc([0, barTo], barWidth / 2),
    ],
    (p) => {
      if (p[1] - Math.abs(p[0]) < (w / 2) * Math.SQRT2 || vlen(p) < hub + w) return false;
      if (vlen(p) > body && !lobes.some((lobe) => vdist(p, lobe.c) < lobe.r)) return false;

      return !((Math.abs(p[0]) < barWidth / 2 && p[1] < barTo) || vdist(p, [0, barTo]) < barWidth / 2);
    },
  );
  const placing = { k, at: [at[0] - C0[0], C0[1] - at[1]] as V };
  for (const r of [reach, hub * k + line, hub * k]) c.guideCircle(at, r);
  for (const turn of [0, 90, 180, 270]) c.fill(part, toPath(petal, { ...placing, turn }));
  c.fill(part, toPath([disc([0, 0], hub)], placing));
};

/** The tortoise shell of 亀甲 (frame 41, right page, second row, second column): its four radii, the flower's reach and its white lines. */
const SHELL: { r: [number, number, number, number]; reach: number; line: number } = { r: [92, 58, 52.5, 49.5], reach: 41, line: 2.5 };

/** The white line between two of the three shells of 三ッきっこう: the one printed line they share in the cell. */
const SEAM = 2.7;

/** A shell's outer radius, so that three shells a third of a turn apart, that white line between them, have their outer corners on the layout circle. */
const SHELLS_OUTER = (R - SEAM / Math.sqrt(3)) / 2;

/** The three shells of 三ッきっこう (frame 41, right page, first row, second column): their places on the page (the top one, the lower right, the lower left), their four radii, the flowers' reach and their white lines. */
const SHELLS: { at: Pt[]; r: [number, number, number, number]; reach: number; line: number } = { at: [0, 120, 240].map((turn) => polar(R - SHELLS_OUTER, turn)), r: [SHELLS_OUTER, 31.5, 27.5, 24.5], reach: 20, line: 1.5 };

/** A place on the page brought `k` of the way from the crest's centre. */
const toward = (at: Pt, k: number): Pt => [C0[0] + (at[0] - C0[0]) * k, C0[1] + (at[1] - C0[1]) * k];

export const kikkoNiHanabishi = defineCrest({
  id: "kikko-ni-hanabishi",
  name: { en: "Flower lozenge in a hexagon", ja: "亀甲に花菱" },
  reading: "きっこうにはなびし",
  romaji: "kikkō ni hanabishi",
  frame: "hexagon",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hanabishi in a tortoise shell", "kikko hanabishi"],
  construction: {
    en: "A tortoise-shell hexagon, one corner up: a thick band, a narrow white line, a thin line, and inside it the flower lozenge, its side petals a narrow white (about 1.9) from the thin line. The flower is the cell's: four petals of one size, so it is round and not a lozenge. The white lines between the petals, on the diagonals, are wider, 2.5.",
    ja: "角を上にした亀甲です。太い帯、細い白線、細い線の順に重ね、その内側に花菱を収めます。左右の花びらの先は、細い線から細い白（約1.9）だけ離します。花は紋帳の図のとおり、同じ大きさの花びら四枚で、菱形ではなく丸い形です。花びらのあいだの斜めの白い線は、それより太く、2.5です。",
  },
  measured: "Measured from 亀甲 in frame 41 of the 1892 crest book (right page, second row, second column from the right), at the frame's full size, 4180 pixels wide, along lines from the hexagon's centre, and brought to the page with the outer edge of the outer line at 92 (1.75 pixels to a unit). The cell prints three hexagons, none quite regular: each was fitted side by side and its six sides averaged (rule 16). The outer line's middle stands 158.7 pixels out at a corner and the second line's 101.4: the thick band is the ink between them, from 92 in to 58. The third line, 89.4 pixels out and 4.6 wide, is the thin line itself: 52.5 to 49.5. The flower's four petals reach 42.6 up, 42.9 down, 39.4 to the right and about 42 to the left of its own middle, which the print sets a little above the hexagon's. They are drawn equal, 41 from the hexagon's centre, so that the side petals stand a narrow white (1.9) from the thin line, as the right one does in the cell. A petal's edge, read every 7.5 degrees, has a middle lobe at the reach, a dip to about 0.91 of the reach 15 degrees either side of it, a shoulder lobe of about 0.94 at 30 degrees and the notch between two petals at about 0.86 on the diagonal: three circles, of 0.30 of the reach about a point 0.70 out, and of 0.34 about points 0.60 out and 30 degrees either side. A fourth circle, 0.80 of the reach about the middle, joins the three lobes into one petal inside the flower: it is construction geometry, not a line of the print, and none of it shows on the outline. The middle is a printed circle from 6.3 to 9.0 out: a disc of 6.6 in a white ring 2.5 wide. The lines between the petals are 2.6 to 3 wide: white lines of 2.5 on the diagonals. The stamens are printed bars about 5 wide that end about 22.5 out: white bars 4.9 wide with round ends 22.6 out. No number comes from any other drawing.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, second row, second column counted from the right: 亀甲, three hexagonal lines printed one inside another round a round flower of four petals; the outer two lines are read as the edges of the thick band and the third as the thin line (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から二列目「亀甲」（六角形の線が三本、内へ重ねて刷ってあり、その中に花びら四枚の丸い花が入った形。外の二本を太い帯のふち、三本目を細い線と読んでいます。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    c.stepRound(SHELL.r[0]);
    kikkoShell(c, C0, SHELL.r);
    shellFlower(c, "flower-lozenge", C0, SHELL.reach, SHELL.line);
  },
});

export const mitsumoriKikkoNiHanabishi = defineCrest({
  id: "mitsumori-kikko-ni-hanabishi",
  name: { en: "Flower lozenge in three hexagons", ja: "三つ盛り亀甲に花菱" },
  reading: "みつもりきっこうにはなびし",
  romaji: "mitsumori kikkō ni hanabishi",
  frame: "hexagon",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "triangle" }],
  families: [fam("Azai", "浅井", "あざい")],
  aliases: ["three hexagons with flower lozenges", "Azai crest"],
  construction: {
    en: "Three tortoise-shell hexagons, one corner up, one above two, each a narrow white line from the next, each with a thick band, a narrow white line, a thin line and a flower lozenge: the top one first, then the lower right and the lower left. The three stand exactly a third of a turn apart, the white lines between them all one width. The flowers are the cell's: four petals of one size, so they are round and not lozenges.",
    ja: "角を上にした亀甲を三つ、品の字に並べます。三つは中心のまわりに、ちょうど3分の1回転ずつ離して置きます。隣どうしは細い白線一本分だけ離し、その幅は三か所とも同じです。どの亀甲も、太い帯、細い白線、細い線の順に重ね、その内側に花菱を収めます。上、右下、左下の順に作図します。花は紋帳の図のとおり、同じ大きさの花びら四枚で、菱形ではなく丸い形です。",
  },
  measured: "Measured from 三ッきっこう in frame 41 of the 1892 crest book (right page, first row, second column from the right), at the frame's full size, 4180 pixels wide. The three hexagons share their sides in the print. Fitted side by side, their outer lines' middles are 69.2 pixels from each centre on average (79.9 at a corner), and the centres are 136 to 141 apart, twice that, so each centre stands a corner's length from the crest's middle. The shared printed line is the white line between two shells, 2.6 to 2.8 wide over the three: one width, 2.7, is used for all three (rule 16). The three centres are set at exact thirds of a turn about the crest's middle (rule 16; the print's top shell sits about 1.5 to the right of that), and the outer corners on the layout circle, 96 out (0.61 units to a pixel): that gives a shell's outer corner radius, 47.22, and the centres 48.78 from the middle. In each shell the second line's middle is 51.0 to 52.9 pixels out at a corner over the three shells, and the third 41.7 to 43.6, about 5 wide: the thick band runs from 47.22 in to 31.5, and the thin line from 27.5 to 24.5. The flowers are too small in the print to measure lobe by lobe. Where they can be read they are the round four-petalled flower of 亀甲 in the same frame (second row, second column from the right), so two cells are used: the lobes' circles, the stamens' width and the middle ring are that cell's, in proportion, and this cell gives each flower its place (the shell's centre) and its size, and was read for the stamens' length (about 0.55 of the reach here too) and the weight of the lines between the petals. Those lines are printed a little finer than the shells' own lines here: white lines of 1.5, a width set by eye from this cell, not measured. The print's petals run to the thin line and touch it in places and not in others, which is the cutter's unevenness (rule 16); ours all reach 20, a white of 1.2 from the thin line at the sides and more above and below, so that flower and thin line stay two shapes at small sizes. Beside the cell (rule 9), that white and the top shell's place are the differences to be seen. No number comes from any other drawing.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, first row, second column counted from the right: 三ッきっこう (three hexagons, one above two, with a flower in each; measured, and drawn with compass and ruler; the flowers' lobes are those of 亀甲 in the same frame, second row, second column counted from the right, where they are large enough to measure)", ja: "右頁、一段目、右から二列目「三ッきっこう」（品の字に並んだ三つの亀甲に、それぞれ花が入った形。寸法を測り、コンパスと定規で描いたもの。花びらの丸い形は、同じコマの二段目、右から二列目「亀甲」の、大きく刷ってある花から測りました）" }, read: READ_AT, measured: true },
  build(c) {
    for (const at of SHELLS.at) {
      c.stepRound(SHELLS.r[0], at);
      kikkoShell(c, at, SHELLS.r);
      shellFlower(c, "flower-lozenge", at, SHELLS.reach, SHELLS.line);
    }
  },
});

export const maruNiMitsumoriKikkoNiHanabishi = defineCrest({
  id: "maru-ni-mitsumori-kikko-ni-hanabishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the three flower-bearing shells only without a ring, 三ッきっこう (frame 41, right page, first row, second column), the package's mitsumori-kikko-ni-hanabishi. Its shells and flowers follow that cell, set in a ring; the bands were measured from present-day pictures (NOTICE.md), and this drawing still uses them. The ring is the package's medium ring (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にある、花菱を入れた三つの亀甲は、輪のない「三ッきっこう」（41コマ、右頁、一段目、右から二列目。このパッケージの「三つ盛り亀甲に花菱」）だけです。亀甲と花菱はその図のとおりに描き、輪に入れています。帯は今の絵から測ったもので（NOTICE.md）、この絵は今もその寸法を使っています。輪は、このパッケージの中輪（ルール6）です。",
  },
  name: { en: "Flower lozenge in three hexagons in a circle", ja: "丸に三つ盛り亀甲に花菱" },
  reading: "まるにみつもりきっこうにはなびし",
  romaji: "maru ni mitsumori kikkō ni hanabishi",
  frame: "ring-medium",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["three hexagons with flower lozenges in a ring", "丸に三つ盛り亀甲"],
  construction: {
    en: "The three hexagons with their flower lozenges inside a ring about a tenth of the diameter thick, the corners of the hexagons a narrow white line from it.",
    ja: "直径の約10分の1の太さの輪の内側に、花菱の入った三つの亀甲を収め、亀甲の角を輪から細い白線一本分だけ離します。",
  },
  measured: "The three flower-bearing shells follow 三ッきっこう in the 1892 crest book (frame 41, right page, first row, second column from the right). That cell supplies the unringed arrangement. The published ringed variant still uses measurements of the hexagonal bands from the Wikimedia Commons drawings noted in NOTICE: the bands 35, 25, 23 and 21, the flowers' reach 17 and the shells' places are not the ones measured from the cell for 三つ盛り亀甲に花菱. Its ring is the package's medium ring (rule 6), which the shells do not fill: their farthest corners stand 72.7 from the centre, not 75.7.",
  build(c) {
    c.ring("ring-medium");
    for (const at of [[100, 65], [132, 120], [68, 120]] as Pt[]) kikkoHanabishi(c, at, [35, 25, 23, 21], 17);
  },
});

export const maruNiKikkoNiHanabishi = defineCrest({
  id: "maru-ni-kikko-ni-hanabishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 40 and 41 have no tortoise shell with a flower lozenge in a ring (41, right page, first row, third column is two shells interlocked round the flower, another crest). Its shell and flower are the package's 亀甲に花菱 kikko-ni-hanabishi, measured from frame 41, right page, second row, second column (亀甲), unchanged but for their size, set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。40コマと41コマに、輪の中に花菱入りの亀甲を収めた図はありません（41コマ、右頁、一段目、右から三列目の図は、花菱のまわりに二つの亀甲を組んだ別の紋です）。亀甲と花菱は、紋帳の「亀甲」（41コマ、右頁、二段目、右から二列目）から測った、このパッケージの「亀甲に花菱」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  name: { en: "Flower lozenge in a hexagon in a circle", ja: "丸に亀甲に花菱" },
  reading: "まるにきっこうにはなびし",
  romaji: "maru ni kikkō ni hanabishi",
  frame: "ring-medium",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hanabishi in a tortoise shell in a ring"],
  construction: {
    en: "The tortoise-shell hexagon of 亀甲に花菱 with its flower, a round flower of four petals of one size, inside a ring about a tenth of the diameter thick, its top and bottom corners a narrow white from the ring.",
    ja: "直径の約10分の1の太さの輪の中に、「亀甲に花菱」の亀甲と花を収めます。花は、同じ大きさの花びら四枚の丸い花です。亀甲の上と下の角は、輪から細い白線一本分だけ離します。",
  },
  build(c) {
    const k = (c.ring("ring-medium") - RING_GAP) / SHELL.r[0];
    c.stepRound(SHELL.r[0] * k);
    kikkoShell(c, C0, SHELL.r.map((one) => one * k) as [number, number, number, number]);
    shellFlower(c, "flower-lozenge", C0, SHELL.reach * k, SHELL.line * k);
  },
});

export const mitsumoriKikko = defineCrest({
  id: "mitsumori-kikko",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: its three shells, one above two, are printed only with a flower in each, 三ッきっこう (frame 41, right page, first row, second column), the package's 三つ盛り亀甲に花菱 mitsumori-kikko-ni-hanabishi. These are that crest's three shells, measured from that cell, at the same size and places (a third of a turn apart, one white line of 2.7 between each two), without the flowers.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。品の字に並んだ三つの亀甲は、それぞれに花の入った「三ッきっこう」（41コマ、右頁、一段目、右から二列目。このパッケージの「三つ盛り亀甲に花菱」）としてだけ載っています。その図から測った三つの亀甲を、同じ大きさ、同じ位置のまま（3分の1回転ずつ離し、あいだの白線はどれも2.7）、花を入れずに描いています。",
  },
  name: { en: "Three hexagons", ja: "三つ盛り亀甲" },
  reading: "みつもりきっこう",
  romaji: "mitsumori kikkō",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["three tortoise shells", "三つ亀甲"],
  construction: {
    en: "Three tortoise-shell hexagons, one corner up, one above two, each a narrow white line from the next, each a thick band, a narrow white line and a thin line, empty inside: the top one first, then the lower right and the lower left.",
    ja: "角を上にした亀甲を三つ、品の字に並べます。隣どうしは細い白線一本分だけ離します。どの亀甲も、太い帯、細い白線、細い線の順に重ね、中には何も入れません。上、右下、左下の順に作図します。",
  },
  build(c) {
    for (const at of SHELLS.at) {
      c.stepRound(SHELLS.r[0], at);
      kikkoShell(c, at, SHELLS.r, "tortoise-shell");
    }
  },
});

export const itowaNiMitsumoriKikkoNiHanabishi = defineCrest({
  id: "itowa-ni-mitsumori-kikko-ni-hanabishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the three flower-bearing shells only without a ring, 三ッきっこう (frame 41, right page, first row, second column), the package's 三つ盛り亀甲に花菱 mitsumori-kikko-ni-hanabishi. These are that crest's shells and flowers, measured from that cell, at their places but scaled about the crest's centre by one number, so that the three outer corners stand the package's white (3.5) inside the package's thread ring (rule 6). The ring is not in the cell.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にある、花菱を入れた三つの亀甲は、輪のない「三ッきっこう」（41コマ、右頁、一段目、右から二列目。このパッケージの「三つ盛り亀甲に花菱」）だけです。その図から測った亀甲と花菱を、並べ方はそのままで、紋の中心に向けて同じ割合で縮め、外側の三つの角が、このパッケージの糸輪（ルール6）から、輪の内側の白（3.5）だけ離れるようにしています。輪は紋帳の図にはありません。",
  },
  name: { en: "Flower lozenge in three hexagons in a thread ring", ja: "糸輪に三つ盛り亀甲に花菱" },
  reading: "いとわにみつもりきっこうにはなびし",
  romaji: "itowa ni mitsumori kikkō ni hanabishi",
  frame: "ring-thread",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["three hexagons with flower lozenges in a thread ring"],
  construction: {
    en: "The three hexagons of 三つ盛り亀甲に花菱 with their round four-petalled flowers, one above two, inside a ring as fine as a thread, each of the three outer corners the same narrow white from the ring.",
    ja: "糸のように細い輪の中に、「三つ盛り亀甲に花菱」の三つの亀甲を品の字に並べ、それぞれに花びら四枚の丸い花を入れます。外側の三つの角は、どれも輪から同じ細い白だけ離します。",
  },
  build(c) {
    const k = (c.ring("ring-thread") - RING_GAP) / 96;
    const r = SHELLS.r.map((one) => one * k) as [number, number, number, number];
    for (const at of SHELLS.at) {
      c.stepRound(r[0], toward(at, k));
      kikkoShell(c, toward(at, k), r);
      shellFlower(c, "flower-lozenge", toward(at, k), SHELLS.reach * k, SHELLS.line * k);
    }
  },
});

export const kikkoNiMitsuGashiwa = defineCrest({
  id: "kikko-ni-mitsu-gashiwa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 16, 17, 40 and 41 have no oak leaves in a tortoise shell. Its shell is the package's 亀甲に花菱 kikko-ni-hanabishi's, measured from frame 41, right page, second row, second column (亀甲); its three oak leaves are the package's 三つ柏 mitsu-gashiwa, measured from frame 17, right page, third row, second column (三ッかしは), unchanged but for their size, their tips at the flower's reach in that shell (41: chosen from 亀甲に花菱, not measured from the leaves).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。16、17、40、41コマに、亀甲に柏を入れた図はありません。亀甲は、紋帳の「亀甲」（41コマ、右頁、二段目、右から二列目）から測った、このパッケージの「亀甲に花菱」の亀甲です。三枚の柏の葉は、紋帳の「三ッかしは」（17コマ、右頁、三段目、右から二列目）から測った、このパッケージの「三つ柏」です。大きさだけを変え、葉の先が、「亀甲に花菱」の左右の花びらの先と同じところまで届くようにしています。この41という数は、葉を測って出したものではなく、「亀甲に花菱」の花菱が届くところから決めたものです。",
  },
  name: { en: "Three oak leaves in a hexagon", ja: "亀甲に三つ柏" },
  reading: "きっこうにみつがしわ",
  romaji: "kikkō ni mitsu-gashiwa",
  frame: "hexagon",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["oak leaves in a tortoise shell"],
  construction: {
    en: "A tortoise-shell hexagon, one corner up: a thick band, a narrow white line, a thin line, and inside it the three oak leaves, their tips as far out as the flower lozenge's side petals in 亀甲に花菱, the nearest white to a side about 3.9. The white veins are 0.73 wide on the page, a width kept fixed when the leaves were made smaller, finer than in 丸に三つ柏.",
    ja: "角を上にした亀甲です。太い帯、細い白線、細い線の順に重ね、その内側に三枚の柏の葉を収めます。葉の先は、「亀甲に花菱」の左右の花びらの先と同じところまで届かせます。葉と辺のあいだの白は、いちばん狭いところで約3.9です。白い葉脈の幅は0.73で、葉を小さくしてもこの幅は変えていません。「丸に三つ柏」より細い線です。",
  },
  build(c) {
    c.stepRound(SHELL.r[0]);
    kikkoShell(c, C0, SHELL.r);
    mitsuGashiwaBuild(c, "oak", SHELL.reach, 0.73);
  },
});

// Three trefoils of the honeycomb round one hexagon. A hexagon of side A stands corner up; the other nine are laid on it in a
// honeycomb, three round each of the three corners that stand on the vertical and the two slanted lines through its centre.
// Everything is set out from the central hexagon's centre, `HEART`, X so that the whole
// sits in the layout circle.
const SIDE = 23;
const HEART: Pt = [0, 0];
const BAND = 6;
const THIN = 2;
const ARM = 4;
const REACH = 10;
const rad = Math.PI / 180;

/** A point of the honeycomb (x to the right, y up, from the central hexagon's centre) on the page. */
const onSheet = (p: Pt): Pt => [C0[0] + HEART[0] + p[0], C0[1] - HEART[1] - p[1]];
const turnClockwise = (p: Pt, deg: number): Pt => [p[0] * Math.cos(deg * rad) + p[1] * Math.sin(deg * rad), -p[0] * Math.sin(deg * rad) + p[1] * Math.cos(deg * rad)];

/** The corner that three hexagons share, and the centres of those three hexagons: each a side from it, a third of a turn apart. */
const trefoil = (deg: number): { joint: Pt; centres: Pt[] } => {
  const joint = turnClockwise([0, 2 * SIDE], deg);

  return { joint, centres: [0, 120, 240].map((d) => [joint[0] + SIDE * Math.sin((d + deg) * rad), joint[1] + SIDE * Math.cos((d + deg) * rad)] as Pt) };
};

/** The outline of three hexagons laid round a corner: the edges that only one of them has, joined end to end. */
const outlineOf = (centres: Pt[]): Pt[] => {
  const key = (p: Pt): string => `${Math.round(p[0] * 1e4)},${Math.round(p[1] * 1e4)}`;
  const edges = new Map<string, { a: Pt; b: Pt; n: number }>();
  for (const o of centres) {
    const corners = Array.from({ length: 6 }, (_, i) => [o[0] + SIDE * Math.sin(i * 60 * rad), o[1] + SIDE * Math.cos(i * 60 * rad)] as Pt);
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % 6];
      const id = [key(a), key(b)].sort().join(" ");
      const seen = edges.get(id);
      if (seen === undefined) edges.set(id, { a, b, n: 1 });
      else seen.n += 1;
    });
  }
  const free = [...edges.values()].filter((e) => e.n === 1);
  const loop: Pt[] = [free[0].a, free[0].b];
  free.splice(0, 1);
  while (free.length > 0) {
    const last = loop[loop.length - 1];
    const next = free.findIndex((e) => key(e.a) === key(last) || key(e.b) === key(last));
    const [e] = free.splice(next, 1);
    loop.push(key(e.a) === key(last) ? e.b : e.a);
  }
  loop.pop();

  // Corners where two edges run on in the same line are not corners.
  return loop.filter((p, i) => {
    const before = loop[(i + loop.length - 1) % loop.length];
    const after = loop[(i + 1) % loop.length];

    return Math.abs((p[0] - before[0]) * (after[1] - p[1]) - (p[1] - before[1]) * (after[0] - p[0])) > 1e-6;
  });
};

/** The outline drawn `d` inside (a negative `d` outside): each edge moved over by `d`, and each corner where its two moved edges cross. */
const inset = (loop: Pt[], d: number): Pt[] => {
  const area = loop.reduce((sum, p, i) => sum + p[0] * loop[(i + 1) % loop.length][1] - loop[(i + 1) % loop.length][0] * p[1], 0);
  const sign = area > 0 ? 1 : -1;
  const moved = loop.map((p, i) => {
    const q = loop[(i + 1) % loop.length];
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const n: Pt = [(-(q[1] - p[1]) / len) * sign * d, ((q[0] - p[0]) / len) * sign * d];

    return { p: [p[0] + n[0], p[1] + n[1]] as Pt, e: [(q[0] - p[0]) / len, (q[1] - p[1]) / len] as Pt };
  });

  return loop.map((_, i) => {
    const one = moved[(i + loop.length - 1) % loop.length];
    const two = moved[i];
    const t = ((two.p[0] - one.p[0]) * two.e[1] - (two.p[1] - one.p[1]) * two.e[0]) / (one.e[0] * two.e[1] - one.e[1] * two.e[0]);

    return [one.p[0] + one.e[0] * t, one.p[1] + one.e[1] * t] as Pt;
  });
};

/** A line of width `w` along an outline moved in by `d`: the black between that outline moved out half the width and moved in half of it. */
const lineAlong = (loop: Pt[], d: number, w: number): Path => poly(inset(loop, d - w / 2).map(onSheet)).join(poly(inset(loop, d + w / 2).map(onSheet)));

/** A bar of width ARM from `from` along the direction `deg` (clockwise from up) for `length`, starting half its width behind. */
const bar = (from: Pt, deg: number, length: number): Path => {
  const along: Pt = [Math.sin(deg * rad), Math.cos(deg * rad)];
  const across: Pt = [along[1], -along[0]];
  const start: Pt = [from[0] - (along[0] * ARM) / 2, from[1] - (along[1] * ARM) / 2];
  const end: Pt = [from[0] + along[0] * length, from[1] + along[1] * length];
  const corner = (p: Pt, side: number): Pt => [p[0] + (across[0] * ARM * side) / 2, p[1] + (across[1] * ARM * side) / 2];

  return poly([corner(start, 1), corner(end, 1), corner(end, -1), corner(start, -1)].map(onSheet));
};

export const bishamonKikko = defineCrest({
  id: "bishamon-kikko",
  name: { en: "Bishamon tortoise shell", ja: "毘沙門亀甲" },
  reading: "びしゃもんきっこう",
  romaji: "bishamon kikkō",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["bishamon kikko", "bishamonkikko", "bishamon hexagons"],
  construction: {
    en: "A honeycomb of hexagons, one corner up, a central one left empty and three trefoils round it, one on top and one at each lower side. A trefoil is three hexagons round one shared corner. Each is a heavy band along its outline, a thin line a narrow white gap inside it, and a three-armed Y from the shared corner into the three hexagons. The trefoils share their outlines where they meet.",
    ja: "角を上にした六角形を蜂の巣のように並べ、真ん中の一つは空けて、そのまわりに三つ葉を三つ置きます。一つは上に、あとの二つは左右の下に置きます。三つ葉は、一つの角に集まる六角形三つです。どの三つ葉も、外の縁に沿う太い帯、細い白いすき間をはさんでその内側にある細い線、そして角から三つの六角形へ伸びる、三本の腕を持つY字でできています。三つ葉どうしが出会うところは、縁を共有します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, first row, first column: 毘沙門きっこう (three trefoils of hexagons round an empty hexagon; measured, and drawn with compass and ruler)", ja: "右頁、一段目、右から一列目「毘沙門きっこう」（空いた六角形のまわりに三つ葉が三つ。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-26", measured: true },
  build(c) {
    for (const deg of [0, 120, 240]) {
      const { joint, centres } = trefoil(deg);
      const outline = outlineOf(centres);
      c.fill("tortoise-shell", lineAlong(outline, 0, BAND), "evenodd");
      c.fill("tortoise-shell", lineAlong(outline, REACH, THIN), "evenodd");
      for (const o of centres) c.fill("tortoise-shell", bar(joint, (Math.atan2(o[0] - joint[0], o[1] - joint[1]) * 180) / Math.PI, SIDE));
    }
  },
});
