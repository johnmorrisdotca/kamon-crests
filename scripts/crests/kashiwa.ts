import { RING_GAP } from "../construct/builder.ts";
import { TSURU_GASHIWA_REACH, tsuruGashiwaBuild, imoKashiwaBuild, hosowaNiImoKashiwaBuild } from "./drawn/kashiwa.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

export const tsuruGashiwa = defineCrest({
  id: "tsuru-gashiwa",
  name: { en: "Trailing oak leaves", ja: "蔓柏" },
  reading: "つるがしわ",
  romaji: "tsurugashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [fam("Yamamoto", "山本", "やまもと")],
  familySources: [
    { en: "Yamamoto (Seiwa Genji, Yoshimitsu line) — Numata, Japanese Heraldry, frame 346",
      ja: "山本（清和源氏義光流） — 沼田頼輔『日本紋章学』346コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/346" },
  ],
  aliases: ["蔓かしは"],
  construction: { en: "Three oak leaves surround a round heart. Three paired curls spring from the spaces between them.", ja: "丸い中心を三枚の柏で囲み、その間から二股に巻く蔓を三つ伸ばします。" },
  measured: "Each veined leaf and paired curl repeats through thirds of the circle.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, second row, second column from the right: 蔓かしは", ja: "右頁、二段目、右から二列目「蔓かしは」" }, read: "2026-11-26", measured: true },
  build(c) {
    tsuruGashiwaBuild(c);
  },
});

export const maruNiTsuruGashiwa = defineCrest({
  id: "maru-ni-tsuru-gashiwa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 17, where the book prints its oak leaves, has three oak leaves in a ring (丸に三ッ柏, right page, second row, first column) but not the vine oak in a ring. The motif is the package's 蔓柏 tsuru-gashiwa, measured from its cell, frame 17, right page, second row, second column from the right (蔓かしは), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The outer edge of one curl of each pair, the farthest part from the centre, meets the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の柏が並ぶ17コマには、輪に入った三枚の柏（「丸に三ッ柏」、右頁、二段目、右から一列目）はありますが、輪に入った蔓柏はありません。図柄は、紋帳の17コマ、右頁、二段目、右から二列目の「蔓かしは」から測った、このパッケージの「蔓柏」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。蔓の巻きの外の縁（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Trailing oak leaves in a circle", ja: "丸に蔓柏" },
  reading: "まるにつるがしわ",
  romaji: "maru ni tsuru gashiwa",
  frame: "ring-medium",
  motifs: tsuruGashiwa.motifs,
  families: [],
  aliases: ["vine oak ring", "trailing oak ring", "丸に蔓かしは"],
  construction: { en: "The trailing oak leaves scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "蔓柏を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: tsuruGashiwa.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / TSURU_GASHIWA_REACH);
    tsuruGashiwaBuild(c);
  },
});

export const imoKashiwa = defineCrest({
  id: "imo-kashiwa",
  name: { en: "Three small-scaled oak leaves", ja: "いも柏" },
  reading: "いもかしわ",
  romaji: "imo kashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["いもかしワ"],
  construction: { en: "Three narrow, rounded oak leaves meet in a small round joint.", ja: "ふくらみのある細い三枚の柏を、小さな丸い中心に合わせます。" },
  measured: "The lobes stay close to the three stems, leaving wide open bays.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, first row, third column from the right: いもかしワ", ja: "左頁、一段目、右から三列目「いもかしワ」" }, read: "2026-11-26", measured: true },
  build(c) {
    imoKashiwaBuild(c);
  },
});

export const hosowaNiImoKashiwa = defineCrest({
  id: "hosowa-ni-imo-kashiwa",
  name: { en: "Three small-scaled oak leaves in a fine ring", ja: "細輪にいも柏" },
  reading: "ほそわにいもかしわ",
  romaji: "hosowa ni imo kashiwa",
  frame: "ring-thin",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["細ワニいもかしワ"],
  construction: { en: "Three narrow, rounded oak leaves stand in a fine enclosing ring.", ja: "ふくらみのある細い三枚の柏を、細輪の内側に収めます。" },
  measured: "The same narrow lobes and long straight stems turn in thirds inside the ring.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, second row, third column from the right: 細ワニいもかしワ", ja: "左頁、二段目、右から三列目「細ワニいもかしワ」" }, read: "2026-11-26", measured: true },
  build(c) {
    hosowaNiImoKashiwaBuild(c, c.ring("ring-thin"));
  },
});
