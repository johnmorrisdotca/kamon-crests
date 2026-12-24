import { chochinBuild, maruNiChochinBuild, mitsuChochinBuild, futowaNiChochinBuild } from "./drawn/chochin.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const chochin = defineCrest({
  id: "choban",
  name: { en: "Temple gong plate", ja: "打板" },
  reading: "ちょうばん",
  romaji: "chōban",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ちやうはん"],
  construction: { en: "A scalloped gong plate has two inward curls and two pierced openings.", ja: "ふちが波形の打板に、内へ巻く線を二つ入れ、穴を二つ白く抜きます。" },
  measured: "The curls are mirrored about the line through the upper pointed opening and round lower opening.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "left page, fourth row, second column from the right: ちやうはん", ja: "左頁、四段目、右から二列目「ちやうはん」" }, read: "2026-11-26", measured: true },
  build(c) {
    chochinBuild(c);
  },
});

export const maruNiChoban = defineCrest({
  id: "maru-ni-choban",
  name: { en: "Temple gong plate in a circle", ja: "丸に打板" },
  reading: "まるにちょうばん",
  romaji: "maru ni chōban",
  frame: "ring-medium",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸にちやうはん"],
  construction: { en: "A paired-curl gong plate with two openings sits inside the ring.", ja: "内へ巻く飾りが二つと穴が二つある打板を、輪に収めます。" },
  measured: "The vertical line through the two openings also divides the enclosing ring.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "left page, second row, third column from the right: 丸にちやうはん", ja: "左頁、二段目、右から三列目「丸にちやうはん」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiChochinBuild(c, c.ring("ring-medium"));
  },
});

export const mitsuChoban = defineCrest({
  id: "mitsu-choban",
  name: { en: "Three temple gong plates", ja: "三つ打板" },
  reading: "みつちょうばん",
  romaji: "mitsu chōban",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツちやうはん"],
  construction: { en: "Three paired-curl gong plates turn around the centre.", ja: "内へ巻く飾りが二つある打板を三つ、中心のまわりに回して並べます。" },
  measured: "The three figures turn through equal angles about a shared centre.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "left page, third row, fourth column from the right: 三ツちやうはん", ja: "左頁、三段目、右から四列目「三ツちやうはん」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuChochinBuild(c);
  },
});

export const futowaNiChoban = defineCrest({
  id: "futowa-ni-choban",
  name: { en: "Temple gong plate in a thick ring", ja: "太輪に打板" },
  reading: "ふとわにちょうばん",
  romaji: "futowa ni chōban",
  frame: "ring-thick",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["太ワニちやうはん"],
  construction: { en: "A thick ring surrounds a scalloped gong plate and two inward curls. Two round openings pierce the plate, the lower one larger and set a little left of the upper one.", ja: "太輪の中に、丸いふくらみと内へ巻く飾りが二つある打板を収めます。丸い穴を上下に一つずつ白く抜き、下の穴を大きくして少し左へ寄せます。" },
  measured: "The plate spans about two thirds of the printed ring's outer width. Unlike the pointed opening in the plain cell, this upper opening is nearly round. The lower opening sits slightly left of the vertical axis. The measured drawing makes the paired curls even and uses the catalogue's thick ring.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "left page, fourth row, fourth column from the right: 太ワニちやうはん", ja: "左頁、四段目、右から四列目「太ワニちやうはん」" }, read: "2026-11-26", measured: true },
  build(c) {
    futowaNiChochinBuild(c);
  },
});
