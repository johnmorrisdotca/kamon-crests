import { SHINSEN_MONCHO } from "./books.ts";
import { RING_GAP } from "../construct/builder.ts";
import { KAI_TIP, chigaiKaiBuild, itowaNiChigaiKaiBuild, sanbonKaiBuild } from "./drawn/paddles.ts";
import { defineCrest } from "./util.ts";

export const itowaNiChigaiKai = defineCrest({
  id: "itowa-ni-chigai-kai",
  name: { en: "Crossed paddles in a thread ring", ja: "糸輪に違い櫂" },
  reading: "いとわにちがいかい",
  romaji: "itowa ni chigai kai",
  frame: "ring-thread",
  motifs: [{ motif: "paddle", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["糸ワニちがひかい"],
  construction: {
    en: "Two paddles cross at the base of the blades. Their transverse grips face down inside the thin ring.",
    ja: "二本の櫂を羽根の付け根で交差させ、糸輪の中に収めて、T字形の柄を下へ向けます。",
  },
  measured: "The blades in the printed ring sit close to a right angle, and the right blade crosses in front. The upper tips and lower grips fall just inside the ring.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, third row, third column from the right: 糸ワニちがひかい", ja: "右頁、三段目、右から三列目「糸ワニちがひかい」" }, read: "2026-11-26", measured: true },
  build: itowaNiChigaiKaiBuild,
});

export const maruNiChigaiKai = defineCrest({
  id: "maru-ni-chigai-kai",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 16, where the book prints its paddles, has the crossed paddles only in a thread ring (糸ワニちがひかい, right page, third row, third column from the right), not in a medium ring. The paddles are that cell's, as the package's 糸輪に違い櫂 itowa-ni-chigai-kai draws them, unchanged but for their size; the thread ring is replaced by the package's medium ring with the package's white inside it (rule 6), and the blade tips, the paddles' farthest points, reach 0.79 of the radius, the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の櫂が並ぶ16コマには、糸輪に入った違い櫂（「糸ワニちがひかい」、右頁、三段目、右から三列目）はありますが、中輪に入ったものはありません。櫂は、このパッケージの「糸輪に違い櫂」が描くその図の櫂で、大きさだけを変えています。糸輪をこのパッケージの中輪（ルール6）に替え、輪の内側の白を残して、いちばん遠い櫂の先が半径の0.79倍、輪の内側の白に届くようにしています。",
  },
  name: { en: "Crossed paddles in a circle", ja: "丸に違い櫂" },
  reading: "まるにちがいかい",
  romaji: "maru ni chigai kai",
  frame: "ring-medium",
  motifs: itowaNiChigaiKai.motifs,
  families: [],
  aliases: ["crossed paddles in a ring", "crossed oars in a ring"],
  construction: { en: "The crossed paddles of the thread-ringed crest, set in a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "糸輪に違い櫂と同じ二本の櫂を、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: itowaNiChigaiKai.source,
  build(c) {
    chigaiKaiBuild(c, (c.ring("ring-medium") - RING_GAP) / KAI_TIP);
  },
});

export const sanbonKai = defineCrest({
  id: "sanbon-kai",
  name: { en: "Three paddles", ja: "三本櫂" },
  reading: "さんぼんかい",
  romaji: "sanbon kai",
  frame: "none",
  motifs: [{ motif: "paddle", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三本かい"],
  construction: {
    en: "Three paddles gather at one point. The upright one stands in front, blade up and grip down; the other two cross behind it, each with its grip above on one side and its blade below on the other.",
    ja: "三本の櫂を一点に集めます。立てた一本を手前にし、水かきを上、握りを下にします。ほかの二本はその後ろで交差し、握りを片側の上に、水かきを反対側の下に向けます。",
  },
  measured: "The book's paddles, in its pixels, are each 294 from the middle of the grip to the tip of the blade, as the crossed paddles' paddle is in its own proportions, so it is used here, 1.58 of its units to the pixel. The upright one's grip stands 116 below the point where the blades gather; the slanting ones' grips stand 119.5 to either side and 97.5 above it, and their blades point 31.1 degrees below level. The book's blades are 65 across, the paddle's 0.22 of its length, the same.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, second row, third column from the right: 三本かい", ja: "右頁、二段目、右から三列目「三本かい」" }, read: "2026-11-28", measured: true },
  build: sanbonKaiBuild,
});
