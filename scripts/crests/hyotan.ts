import { itsutsuHyotanBuild, maruNiHyotanBuild, mitsuChigaiHyotanBuild } from "./drawn/hyotan.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { mutsuHyotanBuild } from "./drawn/mutsu-hyotan.ts";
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

export const mutsuHyotan = defineCrest({
  id: "mutsu-hyotan",
  name: { en: "Six gourds", ja: "六つ瓢箪" },
  reading: "むつひょうたん",
  romaji: "mutsu hyōtan",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ瓢箪"],
  construction: {
    en: "Six gourds turn about the centre like a pinwheel, a sixth of a turn apart. Each is a round bulb narrowing to the middle, and every two side by side share the curved line between them.",
    ja: "瓢箪を六つ、六分の一回りずつずらして、風車のように真ん中のまわりに回します。どれも丸いふくらみが真ん中へ細くなり、となり合う二つは間の曲線を分け合います。",
  },
  measured: "The book's cell, in its pixels from the centre: each line between two gourds from the centre through 61.7 across at 48.3 up to 92.9 across at 67.1 up; each bulb round through 149.2 and 123.3 up at 45 and 97 across, reaching about 158 from the centre.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, first row, fourth column from the right: 六ッ瓢箪", ja: "右頁、一段目、右から四列目「六ッ瓢箪」" }, read: "2026-11-29", measured: true },
  build: mutsuHyotanBuild,
});
