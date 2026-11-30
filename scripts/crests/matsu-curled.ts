import { mitsuyoseMatsubaBuild } from "./drawn/mitsuyose-matsuba.ts";
import { mitsuMatsubaBuild } from "./drawn/matsu-curled.ts";
import { mitsuMatsubaMatsukasaBuild } from "./drawn/matsu-cone-scroll.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mitsuMatsuba = defineCrest({
  id: "mitsu-matsuba",
  name: { en: "Three curved pine needles", ja: "三つ松葉" },
  reading: "みつまつば",
  romaji: "mitsu matsuba",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッまつば"],
  construction: { en: "Three long curved needles with flared ends turn about the same centre.", ja: "付け根が広がった、長く曲がる松葉を三本、同じ中心のまわりに回します。" },
  measured: "Each hooked foot joins one outer sweep and one inner sweep. The three sweeps leave the central field clear.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, first row, second column from the right: 三ッまつば", ja: "右頁、一段目、右から二列目「三ッまつば」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuMatsubaBuild(c);
  },
});

export const mitsuMatsubaMatsukasa = defineCrest({
  id: "mitsu-matsuba-matsukasa",
  name: { en: "Three pine needles and cones", ja: "三つ松葉松笠" },
  reading: "みつまつばまつかさ",
  romaji: "mitsu matsuba matsukasa",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ松葉まつかさ"],
  construction: { en: "Three scaled pine cones share a small joint. Pairs of curved needles turn around them and meet the circular boundary.", ja: "うろこのある松笠三つを小さな節でつなぎます。曲がった松葉を二本ずつまわりに回し、円周につなぎます。" },
  measured: "The book cell gives the cone widths, paired needle sweeps and continuous round silhouette. The three cone-and-needle units repeat at equal angles.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, fourth row, first column from the right: 三ッ松葉まつかさ", ja: "右頁、四段目、右から一列目「三ッ松葉まつかさ」" }, read: "2026-11-27", measured: true },
  build: mitsuMatsubaMatsukasaBuild,
});

export const mitsuyoseMatsuba = defineCrest({
  id: "mitsuyose-matsuba",
  name: { en: "Three clustered pine needles", ja: "三つ寄せ松葉" },
  reading: "みつよせまつば",
  romaji: "mitsu yose matsuba",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせ松葉"],
  construction: {
    en: "Three round loops are set a third of a turn apart, with their outer bands meeting at the shoulders. Three smaller open feet meet near the centre, with pointed flares and a notch in the heel.",
    ja: "丸い松葉を三分の一回転ずつ並べ、外側の帯を肩でつなぎます。中心近くに先が尖った白抜きの付け根を三つ寄せ、それぞれのかかとに切れ込みを入れます。",
  },
  measured: "Frame 31 R2 C4 gives the three open loops with flared feet. Their outer circles have radius 46 at a distance of 47 from the middle on the 200-unit page. The band is 4.5 units at the crown. The openings narrow towards three matching hooked feet. The three repetitions are exact turns.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, second row, fourth column from the right: 三ッよせ松葉", ja: "右頁、二段目、右から四列目「三ッよせ松葉」" }, read: "2026-11-29", measured: true },
  build: mitsuyoseMatsubaBuild,
});
