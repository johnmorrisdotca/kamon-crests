import { mutsuChojiBuild, yatsuChojiBuild, kokonotsuChojiBuild, chuwaNiMutsuChojiBuild } from "./drawn/choji-circles.ts";
import { mitsuwariKageAwaseChojiBuild } from "./drawn/mitsuwari-kage-awase-choji.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mutsuChoji = defineCrest({
  id: "mutsu-choji",
  name: { en: "Six cloves", ja: "六つ丁子" },
  reading: "むつちょうじ",
  romaji: "mutsu chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ丁子"],
  construction: { en: "Six veined clove flowers radiate from a small round joint.", ja: "筋のある丁子の花を、小さな丸い節から六方へ出します。" },
  measured: "Each clove has a pointed foot at the hub and three rounded petal lobes at its outer end.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, first row, first column from the right: 六ッ丁子", ja: "左頁、一段目、右から一列目「六ッ丁子」" }, read: "2026-11-26", measured: true },
  build(c) {
    mutsuChojiBuild(c);
  },
});

export const yatsuChoji = defineCrest({
  id: "yatsu-choji",
  name: { en: "Eight cloves", ja: "八つ丁子" },
  reading: "やつちょうじ",
  romaji: "yatsu chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["八ッ丁子"],
  construction: { en: "Eight veined cloves turn round a small circular joint, with outward three-lobed blossoms.", ja: "筋のある丁子を、丸い節のまわりに八つ置きます。三つに分かれた花は外へ向けます。" },
  measured: "Eight bodies meet at the hub, and their rounded flower edges form the perimeter.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, third row, first column from the right: 八ッ丁子", ja: "左頁、三段目、右から一列目「八ッ丁子」" }, read: "2026-11-26", measured: true },
  build(c) {
    yatsuChojiBuild(c);
  },
});

export const kokonotsuChoji = defineCrest({
  id: "kokonotsu-choji",
  name: { en: "Nine cloves", ja: "九つ丁子" },
  reading: "ここのつちょうじ",
  romaji: "kokonotsu chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 9, arrangement: "radial" }],
  families: [],
  aliases: ["九ッ丁子"],
  construction: { en: "Nine clove buds meet at a round centre, with grouped petals along the edge.", ja: "九つの丁子のつぼみを丸い中心に寄せ、花びらを外側にまとめます。" },
  measured: "The nine teardrop bodies meet their small central joint, while three petals mark the head of each bud.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, fourth row, first column from the right: 九ッ丁子", ja: "左頁、四段目、右から一列目「九ッ丁子」" }, read: "2026-11-26", measured: true },
  build(c) {
    kokonotsuChojiBuild(c);
  },
});

export const chuwaNiMutsuChoji = defineCrest({
  id: "chuwa-ni-mutsu-choji",
  name: { en: "Six cloves in a medium ring", ja: "中輪に六つ丁子" },
  reading: "ちゅうわにむつちょうじ",
  romaji: "chūwa ni mutsu chōji",
  frame: "ring-medium",
  motifs: [{ motif: "clove", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["中ワニ六ッ丁子"],
  construction: { en: "Six cloves form an even rosette within a medium ring. All their pointed feet meet around the joint.", ja: "中輪の内側に丁子を六つ均等に置きます。とがった根元は丸い節のまわりに集めます。" },
  measured: "The published plain clove supplies the shape of each of the six blooms. The ring leaves a narrow clearance at their outer petals.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, fourth row, fourth column from the right: 中ワニ六ッ丁子", ja: "右頁、四段目、右から四列目「中ワニ六ッ丁子」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuwaNiMutsuChojiBuild(c);
  },
});

export const mitsuwariKageAwaseChoji = defineCrest({
  id: "mitsuwari-kage-awase-choji",
  name: { en: "Three split cloves joined in outline", ja: "三つ割り陰合わせ丁子" },
  reading: "みつわりかげあわせちょうじ",
  romaji: "mitsuwari kage awase chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ陰合セ丁子", "三ッワリ陰合丁子"],
  construction: {
    en: "Three cloves in outline fill a circle, their buds toward the middle. Each has a cap on the rim, a round bud inward of it and a side petal to the left and right. The buds touch one another round a small opening. Neighbouring side petals meet inside the rim, and a single line runs on from there to the rim. The bud and both side petals have a short line apiece.",
    ja: "輪郭の線だけで描いた三つの丁子を、つぼみを中心に向けて円の中に並べます。どの丁子も、円の縁に幅の広い花びらがあり、その内側に丸いつぼみ、左右に花びらが一枚ずつあります。つぼみどうしは触れ合い、中心に小さなすき間が残ります。となり合う丁子の横の花びらは、円の縁の手前で合わさり、そこから縁までは一本の線になります。つぼみと左右の花びらには、短い線が一本ずつあります。",
  },
  measured: "From frame 12 in crop pixels. The rim has a radius of 147.4 to the middle of its line, and the line is 4.4 wide. The three printed cloves were laid over one another, a third of a turn apart, and each part takes the mean of the three. The caps reach in to 90 to 95 pixels from the middle and are drawn at 92.5. The buds reach in to 8 to 14 and are drawn at 10. Neighbouring side petals meet 104 to 112 from the middle and are drawn meeting at 108, and one shared line runs on to the rim, as in all three places in the print. Two pairs of buds touch in the print and the third stands just apart. Here all three touch, 38 from the middle. The specks in the paper are left out.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, third row, fourth column from the right: 三ッワリ陰合セ丁子", ja: "右頁、三段目、右から四列目「三ッワリ陰合セ丁子」" }, read: "2026-12-31", measured: true },
  build: mitsuwariKageAwaseChojiBuild,
});
