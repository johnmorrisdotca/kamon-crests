import { itsutsuHyotanBuild, maruNiHyotanBuild, mitsuChigaiHyotanBuild } from "./drawn/hyotan.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { musubiHyotanBuild } from "./drawn/musubi-hyotan.ts";
import { defineCrest } from "./util.ts";

export const itsutsuHyotan = defineCrest({
  id: "itsutsu-hyotan",
  name: { en: "Five gourds", ja: "五つ瓢箪" },
  reading: "いつつひょうたん",
  romaji: "itsutsu hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッ瓢箪"],
  construction: { en: "Five rounded gourds point their narrow stems toward the open middle.", ja: "丸い瓢箪を五つ並べ、細い茎を中央のあきへ向けます。" },
  measured: "Five axes are spaced one fifth of a circle apart, with the large bulbs toward the rim.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, first row, third column from the right: 五ッ瓢箪", ja: "右頁、一段目、右から三列目「五ッ瓢箪」" }, read: "2026-11-26", measured: true },
  build(c) {
    itsutsuHyotanBuild(c);
  },
});

export const maruNiHyotan = defineCrest({
  id: "maru-ni-hyotan",
  name: { en: "Gourd in a circle", ja: "丸に瓢箪" },
  reading: "まるにひょうたん",
  romaji: "maru ni hyōtan",
  frame: "ring-medium",
  motifs: [{ motif: "bottle-gourd", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸にひようたん"],
  construction: { en: "One upright bottle gourd sits nearly the full height inside the ring.", ja: "輪の内側のほぼいっぱいの高さに、瓢箪を一つ立てて収めます。" },
  measured: "The two unequal bulbs share the ring's central vertical axis.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, third column from the right: 丸にひようたん", ja: "右頁、四段目、右から三列目「丸にひようたん」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiHyotanBuild(c, c.ring("ring-medium"));
  },
});

export const mitsuChigaiHyotan = defineCrest({
  id: "mitsu-chigai-hyotan",
  name: { en: "Three angled gourds", ja: "三つ違い瓢箪" },
  reading: "みつちがいひょうたん",
  romaji: "mitsu chigai hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッちがひひようたん"],
  construction: { en: "Three broad bottle gourds turn their narrow stems in toward the same point.", ja: "幅広の瓢箪を三つ並べ、細い茎を同じ中心へ向けます。" },
  measured: "Three axes from the open centre meet the wide ends of the bottles.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, second row, third column from the right: 三ッちがひひようたん", ja: "右頁、二段目、右から三列目「三ッちがひひようたん」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuChigaiHyotanBuild(c);
  },
});

export const musubiHyotan = defineCrest({
  id: "musubi-hyotan",
  name: { en: "Tied gourds", ja: "結び瓢箪" },
  reading: "むすびひょうたん",
  romaji: "musubi hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むすびひようたん"],
  construction: {
    en: "Two gourds stand back to back, their narrow tops joined in a band over the middle. Each bulges out at its upper and lower rounds and is hollowed on its inner side, the two hollows nearly meeting at the foot.",
    ja: "瓢箪を二つ背中合わせに立て、細い上の端を真ん中の上で帯のようにつなぎます。どちらも上と下のふくらみで外へ張り出し、内側はくぼんで、二つのくぼみは下の端で近づきます。",
  },
  measured: "The book's cell, in its pixels from the middle of the pair: the band over the middle from 134 to 146 up; each gourd's outside out to 52 at 125 up, 133 at 48 up and 139 at 80 down, its foot to 158 down; its hollow side in to 33 at 90 up, out to 61 at 5 down, and in to 4 at 118 down.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, third row, third column from the right: むすびひようたん", ja: "右頁、三段目、右から三列目「むすびひようたん」" }, read: "2026-11-29", measured: true },
  build: musubiHyotanBuild,
});
