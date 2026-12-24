import { mitsuWariChobanBuild } from "./drawn/mitsu-wari-choban.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const mitsuWariChoban = defineCrest({
  id: "mitsu-wari-choban",
  name: { en: "Temple gong plate in three parts", ja: "三つ割り打板" },
  reading: "みつわりちょうばん",
  romaji: "mitsu wari chōban",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッわりちやうはん"],
  source: { ...cell(11, "left page, second row, fourth column from the right: 三ッわりちやうはん", "左頁、二段目、右から四列目「三ッわりちやうはん」"), read: "2026-12-23" },
  measured: "Read with the outer circle, 281 pixels across, at 96 units. The three printed thirds differ by up to 9 units, and one third drawn from their mean is turned by exact thirds. The print divides the three beaded borders into seven, eight and seven blocks of uneven length; each is drawn as seven equal blocks. The three arms, which meet a little left of the middle in the print, meet in the middle here. Every line is white, 2 units wide, and those that reach the printed circle run through the rim.",
  construction: {
    en: "Three curved arms join in the middle of a disc and hook over at round ends, a third of a turn apart. Between them, scalloped white lines part the disc into three gong plates. On the rim each plate keeps part of the gong's border, a curved row of seven blocks with two more bands inside it, and a small half-round white line on the other side of the arm.",
    ja: "円の中心から三本の腕が三方へ伸び、丸い先を鉤のように曲げます。腕の間では、山の形をつないだ白い線が円を三枚の打板に分けます。どの打板も、円の縁に打板の飾り縁の一部が見え、七つに区切った帯とその内側の二本の帯が弓なりに並びます。腕の反対側の縁には、小さな半円の白い線を一本入れます。",
  },
  build: mitsuWariChobanBuild,
});
