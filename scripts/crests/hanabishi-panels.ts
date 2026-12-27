import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { karahanaBishiMukaiBanaBuild } from "./drawn/karahana-bishi-mukai-bana.ts";
import { itowaNiMitsuWariHanabishiBuild } from "./drawn/itowa-ni-mitsu-wari-hanabishi.ts";
import { rokkakuMitsuWariHanabishiBuild } from "./drawn/rokkaku-mitsu-wari-hanabishi.ts";
import { mitsuKenHanabishiKuzushiBuild } from "./drawn/mitsu-ken-hanabishi-kuzushi.ts";
import { hanabishiTomoeBuild } from "./drawn/hanabishi-tomoe.ts";
import { mitsuWariHanabishiBuild } from "./drawn/hanabishi-panels.ts";
import { defineCrest } from "./util.ts";

export const mitsuWariHanabishi = defineCrest({
  id: "mitsu-wari-hanabishi",
  name: { en: "Three-part flower lozenge", ja: "三つ割り花菱" },
  reading: "みつわりはなびし",
  romaji: "mitsu wari hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ割花びし"],
  construction: {
    en: "Three broad petals grow inward from a thin circular edge. Each has two scalloped shoulders, and the three groups leave a branched opening at the centre.",
    ja: "細い丸い縁から広い花弁を三枚、内向きに置きます。花弁の両側には丸い張り出しがあり、中央には三方に分かれる空きが残ります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "right page, second row, first column from the right: 三ッ割花びし", ja: "右頁、二段目、右から一列目「三ッ割花びし」" }, read: "2026-11-27", measured: true },
  measured: "The 94-unit rim, broad shoulders and scallops are measured from the upper panel in frame 9. The straight veins and the divisions between lobes are regularised, and the three panels are spaced evenly around the rim.",
  build: mitsuWariHanabishiBuild,
});

export const hanabishiTomoe = defineCrest({
  id: "hanabishi-tomoe",
  name: { en: "Swirling flower lozenges", ja: "花菱巴" },
  reading: "はなびしともえ",
  romaji: "hanabishi tomoe",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["花菱ともへ"],
  source: { ...MEIJI_MONCHO, frame: 9, place: { en: "left page, first row, second column from the right: 花菱ともへ", ja: "左頁、一段目、右から二列目「花菱ともへ」" }, read: "2026-12-27", measured: true },
  measured: "At 1.6 print pixels to the unit, the three hearts are about 16 to 19 in radius. The inner lobes reach 13 to 22 from the middle. The three panels have equal turns of 120 degrees, with the lobes and bent white marks averaged. The fine dividing line visible at the top is continued to the mark in each panel. The rim is part of the flower outline.",
  construction: {
    en: "Three flower halves curl around an open centre. Each has a round heart on the rim, a curved white mark and three rounded lobes.",
    ja: "半分の花菱を三つ、中央の空きを囲んで渦を巻くように並べます。それぞれ縁に丸い花心を置き、白い曲線を一本入れ、内側に丸い山を三つ作ります。",
  },
  build: hanabishiTomoeBuild,
});

export const mitsuKenHanabishiKuzushi = defineCrest({
  id: "mitsu-ken-hanabishi-kuzushi",
  name: { en: "Freely drawn flower lozenges with three swords", ja: "三つ剣花菱崩し" },
  reading: "みつけんはなびしくずし",
  romaji: "mitsu ken hanabishi kuzushi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッけん花菱くづし"],
  source: { ...MEIJI_MONCHO, frame: 9, place: { en: "left page, first row, third column from the right: 三ッけん花菱くづし", ja: "左頁、一段目、右から三列目「三ッけん花菱くづし」" }, read: "2026-12-27", measured: true },
  measured: "At 1.6 print pixels to the unit, the petals reach 32 to 37 from the middle, the sword bases 64 to 69. The flower halves are mirrored and set 120 degrees apart, with the three swords midway between them. The two lower flowers show a short vein, repeated on the upper one. The rim joins the hearts and sword tips. The short curves between the flowers continue the base of each sword.",
  construction: {
    en: "Three flower halves face inwards from a round rim. Each has a round heart, a short white line and three lobes. Three sword points reach out to the rim between the flowers.",
    ja: "丸い縁に半分の花菱を三つ、内向きに並べます。それぞれに丸い花心と短い白線一本、丸い山三つがあります。花の間から剣の先が三つ、縁まで伸びます。",
  },
  build: mitsuKenHanabishiKuzushiBuild,
});

export const rokkakuMitsuWariHanabishi = defineCrest({
  id: "rokkaku-mitsu-wari-hanabishi",
  name: { en: "Hexagonal three-part flower lozenge", ja: "六角三つ割り花菱" },
  reading: "ろっかくみつわりはなびし",
  romaji: "rokkaku mitsu wari hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["六角三ッ割花菱"],
  source: { ...MEIJI_MONCHO, frame: 9, place: { en: "left page, first row, fifth column from the right: 六角三ッ割花菱", ja: "左頁、一段目、右から五列目「六角三ッ割花菱」" }, read: "2026-12-27", measured: true },
  measured: "The hexagon is about 310 pixels high. With the radius set to 96, the hearts reach 18 to 23 inwards and the three tips stop 12 to 19 from the middle. The three flowers are alike, each made from two mirrored sides, with their tips at 15 and the hearts at 19. The outer sides are the six ruled edges of the hexagon.",
  construction: {
    en: "Three flower halves fill alternate corners of a hexagon, each with a round heart, three short white veins and two long divisions. Their scalloped edges surround a three-way opening.",
    ja: "六角形の角に一つおきに半分の花菱を三つ置きます。それぞれに丸い花心、短い白い筋三本、長い仕切り二本があります。波打つ縁が三方に広がる空きを囲みます。",
  },
  build: rokkakuMitsuWariHanabishiBuild,
});

export const itowaNiMitsuWariHanabishi = defineCrest({
  id: "itowa-ni-mitsu-wari-hanabishi",
  name: { en: "Three-part flower lozenge in a thread ring", ja: "糸輪に三つ割り花菱" },
  reading: "いとわにみつわりはなびし",
  romaji: "itowa ni mitsu wari hanabishi",
  frame: "ring-thread",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["糸わに三ッわり花ひし"],
  source: { ...MEIJI_MONCHO, frame: 9, place: { en: "left page, second row, fourth column from the right: 糸わに三ッわり花ひし", ja: "左頁、二段目、右から四列目「糸わに三ッわり花ひし」" }, read: "2026-12-27", measured: true },
  measured: "With the outer radius set to 96, the printed band is about 7 wide and the three flowers touch it. The package thread ring is 2.4 wide with 3.5 of white inside it. The three tips are 10 to 14 from the middle, set to 12 on the 90-unit flower radius. The shoulders and veins are mirrored and repeated at 120 degrees.",
  construction: {
    en: "A thread ring surrounds three inward-facing flower halves. Each has a round heart, two long divisions and three short white veins. The scalloped petals leave a three-way opening.",
    ja: "糸輪の中に半分の花菱を三つ、内向きに置きます。それぞれに丸い花心、長い仕切り二本、短い白い筋三本があります。波打つ花びらの間に三方に広がる空きが残ります。",
  },
  build: itowaNiMitsuWariHanabishiBuild,
});

export const karahanaBishiMukaiBana = defineCrest({
  id: "karahana-bishi-mukai-bana",
  name: { en: "Chinese flower lozenge (facing flowers)", ja: "唐花菱（向かい花）" },
  reading: "からはなびし（むかいばな）",
  romaji: "karahana bishi mukai bana",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["唐花ひし"],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "right page, first row, second column from the right: 唐花ひし", ja: "右頁、一段目、右から二列目「唐花ひし」" }, read: "2026-12-27", measured: true },
  measured: "The cell spans about 323 by 280 pixels and tilts about 3 degrees. The lozenge is levelled to 192 by 168. The central opening is about 8 high, with two small scallops either side of each middle lobe. The two flowers are mirrored and turned half a turn. The short side veins visible on the right are repeated on the left.",
  construction: {
    en: "Two half flowers face each other in a wide lozenge. Each has a heart at the corner and three short white veins. A narrow opening with scalloped sides runs from the left tip to the right tip.",
    ja: "横に広い菱の中に、半分の花を上下に一つずつ、向かい合わせに置きます。それぞれ角に花心を置き、短い白い筋を三本入れます。二つの花の間には、両側が波打つ細いすき間が左右の角まで続きます。",
  },
  build: karahanaBishiMukaiBanaBuild,
});
