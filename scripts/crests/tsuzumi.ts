import { mitsuNarabiKodoBuild } from "./drawn/mitsu-narabi-kodo.ts";
import { himotsukiTsuzumiBuild, tsuzumiFrontBuild } from "./drawn/tsuzumi.ts";
import { chigaiKodoBuild, narabiKodoBuild, chigaiTsuzumiBuild } from "./drawn/kodo.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const himotsukiTsuzumi = defineCrest({
  id: "himotsuki-tsuzumi",
  name: { en: "Hand drum with cord", ja: "紐付き鼓" },
  reading: "ひもつきつづみ",
  romaji: "himotsuki tsuzumi",
  frame: "none",
  motifs: [{ motif: "hand-drum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["紐付つづみ"],
  construction: { en: "A round drumhead is bound at six places and loops of cord end in two tassels.", ja: "丸い鼓の面を六か所で締め、回した紐の先に二つの房を付けます。" },
  measured: "The head and its inner disc share a centre. The cord loops follow the off-centre arcs seen behind the head.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, third row, third column from the right: 紐付つづみ", ja: "右頁、三段目、右から三列目「紐付つづみ」" }, read: "2026-11-26", measured: true },
  build(c) {
    himotsukiTsuzumiBuild(c);
  },
});

export const tsuzumi = defineCrest({
  id: "tsuzumi",
  name: { en: "Hand drum", ja: "鼓" },
  reading: "つづみ",
  romaji: "tsuzumi",
  frame: "none",
  motifs: [{ motif: "hand-drum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つづみ"],
  construction: {
    en: "The circular striking head sits in front of a second offset head. Six laces hold the front rim, with two small cord knots at the foot.",
    ja: "正面の丸い打面を、ずらした後ろの面の手前に置きます。正面の縁を六か所で締め、下に二つの紐の結びを付けます。",
  },
  measured: "The two heads overlap with a broad crescent visible above the front face. The inner disc of the front head shares the same centre. The small knots are balanced on either side.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, fourth row, third column from the right: つづみ", ja: "右頁、四段目、右から三列目「つづみ」" }, read: "2026-11-26", measured: true },
  build: tsuzumiFrontBuild,
});

export const narabiKodo = defineCrest({
  id: "narabi-kodo",
  name: { en: "Two drum bodies side by side", ja: "並び鼓胴" },
  reading: "ならびこどう",
  romaji: "narabi kodō",
  frame: "none",
  motifs: [{ motif: "hand-drum", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["ならびつゞみどう"],
  construction: {
    en: "Two drum bodies without their heads stand side by side, the corners of their flat ends meeting. Each has a cup at either end and a waisted barrel between, joined at sharp necks.",
    ja: "皮を張らない鼓の胴を二つ並べて立て、平らな端の角を合わせます。どれも両端に椀形があり、その間のふくらんだ胴とは鋭いくびれでつながります。",
  },
  measured: "The book's bodies, in its pixels: 242 high and 127 across their ends; each cup curves in through a point 40.8 in from the end and 50 out, to a neck 69.5 in and 21 out (the book's two differ, 17.5 and 24.5); the barrel bows out to 33.8 (31 and 36.5).",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, second row, fourth column from the right: ならびつゞみどう", ja: "右頁、二段目、右から四列目「ならびつゞみどう」" }, read: "2026-11-28", measured: true },
  build: narabiKodoBuild,
});

export const chigaiKodo = defineCrest({
  id: "chigai-kodo",
  name: { en: "Crossed drum bodies", ja: "違い鼓胴" },
  reading: "ちがいこどう",
  romaji: "chigai kodō",
  frame: "none",
  motifs: [{ motif: "hand-drum", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひつゞみどう"],
  construction: {
    en: "Two drum bodies without their heads cross on the diagonals, the one rising to the right in front. Each has a cup at either end and a long, slightly waisted barrel between.",
    ja: "皮を張らない鼓の胴を二つ、斜めに交差させ、右上がりの胴を手前にします。どれも両端に椀形があり、その間に長く少しふくらんだ胴があります。",
  },
  measured: "The book's bodies, in its pixels: 288 and 294 long (291 on average) and 120 and 127 across their ends; the cups the side-by-side bodies' cups, ending at necks 22 out; the barrels bowed to about 25.5. Their axes lean 41.4 and 43.6 degrees from level, so each is set at 42.5.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, first row, fourth column from the right: ちがひつゞみどう", ja: "右頁、一段目、右から四列目「ちがひつゞみどう」" }, read: "2026-11-28", measured: true },
  build: chigaiKodoBuild,
});

export const chigaiTsuzumi = defineCrest({
  id: "chigai-tsuzumi",
  name: { en: "Crossed hand drums", ja: "違い鼓" },
  reading: "ちがいつづみ",
  romaji: "chigai tsuzumi",
  frame: "none",
  motifs: [{ motif: "hand-drum", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["違ひつゞみ"],
  construction: {
    en: "Two hand drums cross, each a pair of rounded bells joined by a barrel. The rims of the two upper heads show across their bells. The drum from the upper left lies in front, its barrel over the other's, and the bells lie over the barrels.",
    ja: "鼓を二つ交差させます。どれも丸い椀二つを胴でつないだ形です。上の二つの椀には皮の縁を見せます。左上からの鼓を手前にし、その胴をもう一方の胴の上に重ね、椀は胴の上に置きます。",
  },
  measured: "The book's crest, in its pixels from the middle, mirrored about the upright (its two halves agree to about 6). Each upper bell is three arcs through its corners 140 up and 63 out, 55 up and 138 out, and 21.5 up and 53 out, and through 105 up and 128 out, 25 up and 98 out, and 77.5 up and 33 out between them; the rim of its head is an arc from the outer corner through 87.5 up and 83 out to the top. Each lower bell is three arcs through its corners 60 down and 138 out, 52.5 down and 25.5 out, and 140 down and 58 out. The barrel is a band 57.6 wide with round ends, 74.4 between their centres, about a point 5 to the side and 12 below the middle, 39.8 degrees from level. The book's lower bells come to a sharper point at the foot than these arcs give.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, third row, fourth column from the right: 違ひつゞみ", ja: "右頁、三段目、右から四列目「違ひつゞみ」" }, read: "2026-11-28", measured: true },
  build: chigaiTsuzumiBuild,
});

export const mitsuNarabiKodo = defineCrest({
  id: "mitsu-narabi-kodo",
  name: { en: "Three drum bodies side by side", ja: "三つ並び鼓胴" },
  reading: "みつならびつづみどう",
  romaji: "mitsu narabi tsuzumidō",
  frame: "none",
  motifs: [{ motif: "hand-drum", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["三ツならびつゞみどう"],
  source: { ...MEIJI_MONCHO, frame: 26, place: { en: "left page, second row, fifth column from the right: 三ツならびつゞみどう", ja: "左頁、二段目、右から五列目「三ツならびつゞみどう」" }, read: "2026-12-26", measured: true },
  measured: "The three bodies together are about 297 pixels across and 249 high. The cups are 62 to 69 deep. The necks are about 34 across and the middle 55 to 63 across. All three use the cup and barrel of 並び鼓胴, with equal widths of 99 pixels and equal height. The two tilted ends and the outermost flares are squared up.",
  construction: {
    en: "Three drum bodies stand upright side by side. Each has a cup at either end and a barrel that swells in the middle. Their flat ends meet at the corners, leaving two long spaces between the bodies.",
    ja: "鼓の胴を三つ、横に並べて立てます。どの胴も上下に杯の形を付け、真ん中をふくらませます。平らな端の角を合わせ、胴の間に細長いすき間を二つ残します。",
  },
  build: mitsuNarabiKodoBuild,
});
