import { RING_GAP } from "../construct/builder.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { jumonjigamaBuild } from "./drawn/jumonjigama.ts";
import { KAMA_TIP, chigaiKamaBuild, futatsuKamaBuild, manjigamaBuild, mutsuKamaBuild } from "./drawn/kama.ts";
import { hitotsuKamaBuild } from "./drawn/hitotsu-kama.ts";
import { maruNiHitotsuKamaBuild } from "./drawn/maru-ni-hitotsu-kama.ts";
import { cell } from "./kaku-meyui.ts";
import { MANJI_NOTE } from "./plain-forms.ts";
import { defineCrest } from "./util.ts";

export const futatsuKama = defineCrest({
  id: "futatsu-kama",
  name: { en: "Two opposed sickles", ja: "二つ鎌" },
  reading: "ふたつかま",
  romaji: "futatsu kama",
  frame: "none",
  motifs: [{ motif: "sickle", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二ッ鎌"],
  construction: {
    en: "Two sickles turn half a circle apart to enclose a diamond-shaped opening. Each crescent passes behind the other sickle's rounded handle.",
    ja: "二本の鎌を半回転ずつ向かい合わせ、中央にひし形のすき間を残します。弧を描く刃は、相手の丸い柄の後ろを通ります。",
  },
  measured: "The tips of the blades in the cell reach about 150 from the centre, and the handles angle about 35 degrees from the upright. The ends of the handles are rounded and each contains a small round hole. The pair is regularized to a half-turn.",
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "right page, second row, first column from the right: 二ッ鎌", ja: "右頁、二段目、右から一列目「二ッ鎌」" }, read: "2026-11-26", measured: true },
  build: futatsuKamaBuild,
});

export const chigaiKama = defineCrest({
  id: "chigai-kama",
  name: { en: "Crossed sickles", ja: "違い鎌" },
  reading: "ちがいかま",
  romaji: "chigai kama",
  frame: "none",
  motifs: [{ motif: "sickle", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひ鎌"],
  construction: {
    en: "Two crescent blades point away from the crossing of their handles. A narrow gap marks the handle that passes in front.",
    ja: "二本の柄を交差させ、弧を描く二枚の刃を外側に向けます。手前の柄に沿って細いすき間を残します。",
  },
  measured: "The printed blades extend to an overall width of about 320. The two handles run from about 64 above to 103 below their crossing, with small variations balanced by mirror symmetry in the drawing.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, fourth row, fourth column from the right: ちがひ鎌", ja: "左頁、四段目、右から四列目「ちがひ鎌」" }, read: "2026-11-26", measured: true },
  build: chigaiKamaBuild,
});

export const mutsuKama = defineCrest({
  id: "mutsu-kama",
  name: { en: "Six sickles turning around a hub", ja: "六つ鎌" },
  reading: "むつかま",
  romaji: "mutsu kama",
  frame: "none",
  motifs: [{ motif: "sickle", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ鎌"],
  construction: {
    en: "Six straight handles radiate from a round hub. The arcs of the six blades lead round the outside in the same direction.",
    ja: "丸い中心から六本のまっすぐな柄を放射状に伸ばします。六枚の弧を描く刃は、外側で同じ方向に巡ります。",
  },
  measured: "Six handles join the hub in the native cell. The hub radius is about one seventh of the outside circle; each blade extends out along nearly one sixth of the perimeter. The six positions are made equally spaced.",
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "right page, third row, first column from the right: 六ッ鎌", ja: "右頁、三段目、右から一列目「六ッ鎌」" }, read: "2026-11-26", measured: true },
  build: mutsuKamaBuild,
});

export const manjigama = defineCrest({
  id: "manjigama",
  name: { en: "Manji sickle", ja: "卍鎌" },
  reading: "まんじがま",
  romaji: "manjigama",
  frame: "none",
  motifs: [{ motif: "sickle", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["まんじ鎌"],
  note: MANJI_NOTE,
  source: cell(19, "right page, first row, first column from the right: まんじ鎌", "右頁、一段目、右から一列目「まんじ鎌」"),
  measured: "Four broad blades meet tip to shoulder on a circle about 310 pixels across; the edge is formed by the blades. The central handles are about 39 pixels wide and are inclined about 12 degrees. Paired white lines divide blade from handle, and one narrow curved line follows each blade's inner edge. The drawing evens the widths and smooths those lines.",
  construction: {
    en: "Join four curved sickle blades around the edge of a circle. A ruled cross forms their four handles. Leave two narrow gaps at each collar and a fine curve inside each blade.",
    ja: "円周に沿って四枚の鎌の刃をつなぎます。定規で十字に四本の柄を作り、各つなぎ目に二本の細いすき間を残します。刃の内側にも細い弧を残します。",
  },
  build: manjigamaBuild,
});

export const maruNiHitotsuKama = defineCrest({
  id: "maru-ni-hitotsu-kama",
  name: { en: "Single corded sickle in a circle", ja: "丸に一つ鎌" },
  reading: "まるにひとつかま",
  romaji: "maru ni hitotsu kama",
  frame: "ring-thin",
  motifs: [{ motif: "sickle", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に一ッ鎌"],
  construction: {
    en: "Place the right-facing sickle inside the thin ring. Carry the winding cord through the foot of the handle and over the two loops to its right.",
    ja: "右へ向いた鎌を細い輪に入れます。巻いた紐を柄の下端の穴に通し、右側の二つの輪に重ねます。",
  },
  measured: "The labelled circle is about 315 pixels across. The blade rises from a shoulder at about 120 pixels from the left, and its point remains about 20 pixels clear of the ring. Five courses of the same width turn around the pierced upright handle.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, third row, fourth column from the right: 丸に一ッ鎌", ja: "左頁、三段目、右から四列目「丸に一ッ鎌」" }, read: "2026-11-28", measured: true },
  build: maruNiHitotsuKamaBuild,
});

export const hitotsuKama = defineCrest({
  id: "hitotsu-kama",
  name: { en: "Single corded sickle", ja: "一つ鎌" },
  reading: "ひとつがま",
  romaji: "hitotsu gama",
  frame: "none",
  motifs: [{ motif: "sickle", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッかま"],
  construction: {
    en: "An upright sickle, its blade sweeping out to the left from the top of the bound handle. A cord loops once to the right of the handle and twice to the left of it; one end hangs loose and the other runs through the eye at the foot.",
    ja: "鎌を立て、巻きのある柄の上から刃を左へ大きく反らせます。紐は柄の右で一度、左で二度輪をつくり、一方の端は垂らし、もう一方は柄の下の穴に通します。",
  },
  measured: "The book's sickle, in its pixels: the handle 32.5 wide, from the blade's root at 632 to its rounded foot at 866, with an eye 6 across near the foot and two bands at the top; the blade's back an arc from the handle's top through 415, 600 to its point at 295, 700; the cord 8 wide, in arcs through points along its course.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, second row, fourth column from the right: 一ッかま", ja: "左頁、二段目、右から四列目「一ッかま」" }, read: "2026-11-28", measured: true },
  build: hitotsuKamaBuild,
});

export const maruNiChigaiKama = defineCrest({
  id: "maru-ni-chigai-kama",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 18, where the book prints its sickles, has one sickle in a ring (丸に一ッ鎌, left page, third row, fourth column) but not two crossed. The motif is the package's 違い鎌 chigai-kama, measured from its cell, frame 18, left page, fourth row, fourth column from the right (ちがひ鎌), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). Its blade tips, the farthest part from the centre, meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の鎌が並ぶ18コマには、輪に入った一つの鎌（「丸に一ッ鎌」、左頁、三段目、右から四列目）はありますが、輪に入った違い鎌はありません。図柄は、紋帳の18コマ、左頁、四段目、右から四列目の「ちがひ鎌」から測った、このパッケージの「違い鎌」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。刃の先（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Crossed sickles in a circle", ja: "丸に違い鎌" },
  reading: "まるにちがいかま",
  romaji: "maru ni chigai kama",
  frame: "ring-medium",
  motifs: chigaiKama.motifs,
  families: [],
  aliases: ["crossed sickles ring", "丸に違ひ鎌"],
  construction: { en: "The crossed sickles scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "違い鎌を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: chigaiKama.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / Math.hypot(...KAMA_TIP));
    chigaiKamaBuild(c);
  },
});

export const jumonjigama = defineCrest({
  id: "jumonjigama",
  name: { en: "Cross of sickles", ja: "十文字鎌" },
  reading: "じゅうもんじがま",
  romaji: "jūmonjigama",
  frame: "none",
  motifs: [{ motif: "sickle", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["十文字かま"],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "right page, second row, fourth column from the right: 十文字かま", ja: "右頁、二段目、右から四列目「十文字かま」" }, read: "2026-12-26", measured: true },
  measured: "The circle is about 155 pixels in radius. In units of 96 to that radius the cross is 30 to 32 wide. The four triangular openings reach 66 to 74 along the shorter side and meet the circle at the far end of the longer one. The arms are level and upright, 31 wide, with the four openings alike at quarter turns. The short sides end 70 from the axis. The blades and cross form one solid disc around the white triangles.",
  construction: {
    en: "Four sickle blades curve round the rim of a disc. Their handles form a straight cross. Between each pair of arms a white triangle reaches the rim at one corner, with its other two corners inside the disc.",
    ja: "四枚の鎌の刃を円の縁に沿ってつなぎ、柄をまっすぐな十字にします。十字の腕と腕の間を三角形に白く抜きます。三角形の一つの角は円の縁に届き、あとの二つの角は円の内側にあります。",
  },
  build: jumonjigamaBuild,
});
