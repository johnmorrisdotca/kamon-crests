import { MEIJI_MONCHO } from "./books.ts";
import { kasaneMitsuDomoeBuild } from "./drawn/kasane-mitsu-domoe.ts";
import { tsuruTomoeBuild } from "./drawn/tsuru-tomoe.ts";
import { defineCrest } from "./util.ts";

export const tsuruTomoe = defineCrest({
  id: "tsuru-tomoe",
  name: { en: "Three tomoe in a split ring", ja: "弦巴" },
  reading: "つるともえ",
  romaji: "tsuru tomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "left" }],
  families: [],
  aliases: ["つるともへ"],
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "right page, first row, fifth column from the right: つるともへ", ja: "右頁、一段目、右から五列目「つるともへ」" }, read: "2026-12-26", measured: true },
  measured: "The three circles span about 299, 247 and 200 pixels. Their radii are set to 96, 80 and 64, with equal bridges 18 across at top and bottom. The ring and bridges form one part of the design. The three round heads and curled tails are equal thirds of the same tomoe, with a head radius of 36.5 and a tail arc of 68 in hundredths of the motif radius. The print touches the inner circle. A white line of 2 units separates the solid commas from it.",
  construction: {
    en: "Three commas turn to the left inside a broad ring. Two short links at the top and bottom divide the white space into two curved openings. A fine white line separates the commas from the links.",
    ja: "太い輪の中で三つの巴が左に回ります。上下の短いつなぎで輪の内側の白い部分を左右二つの弧の形に分けます。巴とつなぎの間には細い白線を残します。",
  },
  build: tsuruTomoeBuild,
});

export const kasaneMitsuDomoe = defineCrest({
  id: "kasane-mitsu-domoe",
  name: { en: "Three overlapping tomoe", ja: "重ね三つ巴" },
  reading: "かさねみつどもえ",
  romaji: "kasane mitsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "left" }],
  families: [],
  aliases: ["かさね三ツ巴"],
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "right page, second row, second column from the right: かさね三ツ巴", ja: "右頁、二段目、右から二列目「かさね三ツ巴」" }, read: "2026-12-26", measured: true },
  measured: "The disc is about 298 pixels across. On a radius of 96 the three dividing lines bend at about 45 from the centre and reach the rim about 19 degrees to the left of the nearest upright after turning. Each line is the mean of the three, turned by exact thirds. The three parts are solid, divided by a white line 2 units wide.",
  construction: {
    en: "Three broad tomoe share a disc. Each curls around the next one. Three white lines meet at the centre, turn sharply at the head of each comma and run out to the rim.",
    ja: "円の中を三つの太い巴で埋め、それぞれを隣の巴に重ねます。三本の白線は中心で合わさり、巴の頭で向きを変えて円の縁まで伸びます。",
  },
  build: kasaneMitsuDomoeBuild,
});
