import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiMitsuRinpoKuzushiBuild, rinpoBuild, rinpoBishiBuild } from "./drawn/rinpo.ts";
import { defineCrest } from "./util.ts";

const READ = "2026-11-27";
const PART = "dharma-wheel";

export const rinpoKuzushi = defineCrest({
  id: "rinpo-kuzushi",
  name: { en: "Altered Dharma wheel", ja: "輪宝崩し" },
  reading: "りんぽうくずし",
  romaji: "rinpo kuzushi",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["りんぼうくづし", "輪宝くづし"],
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, first row, first column from the right: りんぼうくづし", ja: "左頁、一段目、右から一列目「りんぼうくづし」" }, read: READ, measured: true },
  measured: "Eight narrow spokes flare to meet a broad rim. Eight small circular perforations sit on their axes inside it. Eight large pointed tips alternate with smaller tips along the outside.",
  construction: {
    en: "Strike the hub and rim and divide them into eight positions. Rule each spoke and strike its curved shoulders. Add alternating large and small outer points and a small round opening at each large point.",
    ja: "軸と輪を打ち、八等分します。輻を直線で引き、外で広がる肩を弧で打ちます。外には大小のとがりを交互に置き、大きいとがりの根に丸い小穴を開けます。",
  },
  build(c) { rinpoBuild(c, { spokes: 8, between: 1, hub: 13, cheek: 13.8, beaded: true }); },
});

export const mutsuRinpoKuzushi = defineCrest({
  id: "mutsu-rinpo-kuzushi",
  name: { en: "Six-spoked altered Dharma wheel", ja: "六つ輪宝崩し" },
  reading: "むつりんぽうくずし",
  romaji: "mutsu rinpo kuzushi",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["六ッりんぼうくづし", "六ッ輪宝くづし"],
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, second row, first column from the right: 六ッりんぼうくづし", ja: "左頁、二段目、右から一列目「六ッりんぼうくづし」" }, read: READ, measured: true },
  measured: "Six stems carry broad sides from a small hub into the circular rim. Two small tips lie between each pair of large terminals around the rim.",
  construction: {
    en: "Divide the rim into six. Set one curved shoulder and ruled stem on each radius. Rule the six large tips with two smaller ones between each pair.",
    ja: "輪を六等分し、各半径に直線の輻と弧の肩を置きます。六つの大きいとがりを引き、その間に小さいとがりを二つずつ置きます。",
  },
  build(c) { rinpoBuild(c, { spokes: 6, between: 2, hub: 14, cheek: 18 }); },
});

export const itsutsuRinpo = defineCrest({
  id: "itsutsu-rinpo",
  name: { en: "Five-spoked Dharma wheel", ja: "五つ輪宝" },
  reading: "いつつりんぽう",
  romaji: "itsutsu rinpo",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["五ッりんぼう", "五ッ輪宝"],
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, fourth row, first column from the right: 五ッりんぼう", ja: "左頁、四段目、右から一列目「五ッりんぼう」" }, read: READ, measured: true },
  measured: "Five spokes widen as they reach the rim, each aimed at one of the five large terminals. Two smaller terminals fill each space between them.",
  construction: {
    en: "Strike the centre and the two edges of a rim. Set five equal flared spokes between them. Around the outer edge, rule one large tip above each spoke and two small tips between them.",
    ja: "軸と輪の内外二つの円を打ちます。その間に外で広がる輻を五本、等間隔に置きます。輪の外では各輻の先に大きいとがりを一つ、その間に小さいとがりを二つずつ引きます。",
  },
  build(c) { rinpoBuild(c, { spokes: 5, between: 2, hub: 13.5, cheek: 23 }); },
});

export const kageRinpo = defineCrest({
  id: "kage-rinpo",
  name: { en: "Outlined Dharma wheel", ja: "陰輪宝" },
  reading: "かげりんぽう",
  romaji: "kage rinpō",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かげりんぼう"],
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, second row, second column from the right: かげりんぼう", ja: "左頁、二段目、右から二列目「かげりんぼう」" }, read: READ, measured: true },
  measured: "Six large pointed swords break the outer rim. Two small ornamented tips sit between each pair. Each large sword carries two narrow openings and lines up with a circular perforation in the rim.",
  construction: {
    en: "Strike the hub and rim and divide them into six. Rule one large sword and two small points in each sector, adding small white openings. Place a round hole in the rim behind each large sword.",
    ja: "軸と輪を打って六等分します。各区画に大きな剣を一つと小さなとがりを二つ引き、白い小穴を置きます。剣の根に沿って輪にも丸い穴を置きます。",
  },
  build(c) { rinpoBuild(c, { spokes: 6, between: 2, hub: 14, cheek: 18, beaded: true, swordTips: true }); },
});

export const maruNiMitsuRinpoKuzushi = defineCrest({
  id: "maru-ni-mitsu-rinpo-kuzushi",
  name: { en: "Three altered wheel blades in a circle", ja: "丸に三つ輪宝崩し" },
  reading: "まるにみつりんぽうくずし",
  romaji: "maru ni mitsu rinpo kuzushi",
  frame: "ring-medium",
  motifs: [{ motif: PART, count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ三ッりんぼう崩"],
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, first row, second column from the right: 丸ニ三ッりんぼう崩, with くづし gloss", ja: "左頁、一段目、右から二列目「丸ニ三ッりんぼう崩」（「くづし」の傍訓）" }, read: READ, measured: true },
  measured: "The book shows three large blades about twice the reach of the smaller points, all meeting a small round hub. On the drawing's working scale the hub is about 9 in radius, with the long tips at 67 and the short points at 35. The collar opening is about 9 wide and 14 high. Three even turns and the catalogue ring regularise the field.",
  construction: {
    en: "Rule three long pointed blades and three short ones round the hub. Cut a white lozenge within the neck of each broad blade, leaving black connections on both sides. Strike the enclosing ring beyond the three long tips.",
    ja: "軸のまわりに長い刃と短い刃を三つずつ交互に引きます。広い刃の付け根を白く菱形に抜き、両脇に黒地を残します。三つの長い刃先の外側に輪を打ちます。",
  },
  build: maruNiMitsuRinpoKuzushiBuild,
});

export const rinpoBishi = defineCrest({
  id: "rinpo-bishi",
  name: { en: "Dharma wheel lozenge", ja: "輪宝菱" },
  reading: "りんぽうびし",
  romaji: "rinpo bishi",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["りんぼうひし"],
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, third row, second column from the right: りんぼうひし", ja: "左頁、三段目、右から二列目「りんぼうひし」" }, read: READ, measured: true },
  measured: "Four large pointed blades stand on the cross. A framed lozenge surrounds the round hub and four smaller inner blades. Each outside edge has three smaller tips, with the middle tip standing farther out. On the compass layout the lozenge reaches 61 sideways and 47 upwards. The four main tips reach about 94 and 77 along those axes, and the twelve smaller tips reach about 10 to 14 beyond the rim. White lines follow the facets seen in the cell.",
  construction: {
    en: "Rule the lozenge and strike its round hub. Rule four large blades on the axes and four small blades between them. Place three small points outside each sloping edge. Leave narrow white facets in the four main blades and the outer points.",
    ja: "菱形を引き、中央に丸い軸を打ちます。縦横に大きな刃を四つ、その間に小さな刃を四つ引きます。菱形の各辺の外に小さなとがりを三つずつ置きます。大きい刃と外側のとがりに細い白線を残します。",
  },
  build: rinpoBishiBuild,
});
