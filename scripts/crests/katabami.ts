import { futowaNiTsuruKatabamiBuild, hanareKenKatabamiBuild, sakaiKatabamiBuild, mitsuWariKatabamiBuild, tsuruKatabamiBuild } from "./drawn/katabami.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

export const maruNiHanareKenKatabami = defineCrest({
  id: "maru-ni-hanare-ken-katabami",
  name: { en: "Separated sword wood sorrel in a circle", ja: "丸に離れ剣片喰" },
  reading: "まるにはなれけんかたばみ",
  romaji: "maru ni hanare ken katabami",
  frame: "ring-medium",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に離剣片喰", "はなれけんかたばみ", "hanare ken katabami"],
  construction: {
    en: "The 299-pixel cell has a band about 19–20 pixels wide; on the 192-unit circle it is 12.5 units. The averaged blade tips reach 81 units, their shoulders stand 22 units from the axis, and the leaf lobes use 23-unit circles at (±19, 50); a 13-unit heart and about 2 units of white separate the parts.",
    ja: "紋帳の輪は直径約299画素、幅19〜20画素なので、直径192単位に対して幅12.5単位にします。剣先は中心から81単位、肩は軸から22単位とし、葉は（±19、50）を中心とする半径23単位の円で作り、半径13単位の芯と約2単位の白ですき間をそろえます。",
  },
  measured: "From the frame 15 cell: ring and heart widths, blade tips and shoulders, the curves of the leaf lobes and the small pentagonal openings. The leaves and blades repeat at exact third turns.",
  note: { en: "Three broad blades alternate with three heart-shaped leaves. The turns are equal and the ring keeps the print’s width.", ja: "幅広い剣とハート形の葉を三つずつ交互に並べます。間隔をそろえ、輪は紋帳の太さを保ちます。" },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, third row, fourth column from the right", ja: "左頁、三段目、右から四列目" }, read: "2026-12-09", measured: true },
  build: hanareKenKatabamiBuild,
});

export const tsuruKatabami = defineCrest({
  id: "tsuru-katabami",
  name: { en: "Vine wood sorrel", ja: "蔓片喰" },
  reading: "つるかたばみ",
  romaji: "tsuru katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["蔓片ばみ", "つる片喰"],
  construction: {
    en: "The cell gives the outer joints about 100 pixels from the centre, the deepest curls about 140 pixels up their axes, and a heart about 22 pixels in radius. At 0.62 units per pixel, the six lobes form three equal mirror pairs and a 4-pixel white cut parts them from the round heart.",
    ja: "紋帳の図では外側のつなぎ目まで約100画素、巻きの先まで軸に沿って約140画素、丸い芯の半径は約22画素です。1画素を0.62単位とし、左右対称の巻きを三組等間隔に置いて、芯との間を4画素分白く抜きます。",
  },
  measured: "Frame 16 gives the paired curl lips, joins to the next leaf, hollow bays and pointed tabs. One pair averages the unequal left and right curls and turns by thirds.",
  note: { en: "Three pairs of curled lobes meet at pointed joints. The spaces between the curled ends stay open.", ja: "先の巻いた葉を三組、外のとがった所でつなぎます。巻きの間は白くあけます。" },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, first row, first column from the right, 蔓片ばみ", ja: "右頁、一段目、右から一列目、蔓片ばみ" }, read: "2026-12-09", measured: true },
  build: tsuruKatabamiBuild,
});

export const futowaNiTsuruKatabami = defineCrest({
  id: "futowa-ni-tsuru-katabami",
  name: { en: "Vine wood sorrel in a thick ring", ja: "太輪に蔓片喰" },
  reading: "ふとわにつるかたばみ",
  romaji: "futowa ni tsuru katabami",
  frame: "ring-thick",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["太輪に蔓片ばみ", "太ワニはるかたばみ"],
  construction: {
    en: "The print’s ring is about 295 pixels across with a 48-pixel band, giving a 31-unit band at a diameter of 192. The 14-pixel heart uses the ring’s scale of 0.65 units per pixel and shares its centre; the curls use 0.69 to match the printed reach and are turned in three mirror pairs.",
    ja: "紋帳の輪は直径約295画素、幅約48画素なので、直径192単位に対して幅31単位にします。半径14画素の芯は輪と同じ中心に置き、1画素を0.65単位とし、巻きは図の広がりに合わせて0.69単位とし、左右対称の三組を等間隔に並べます。",
  },
  measured: "From frame 15: the two distinct ring edges, lengths and widths of the six curling bands, small pointed tabs and central disc. The uncertain caption is indexed under the visible form.",
  note: { en: "Six narrow curls sit inside the print’s heavy ring. The curls mirror in three pairs with white between them.", ja: "紋帳の太い輪の内に細い巻きを六つ置きます。左右対称の巻きを三組作り、間を白くあけます。" },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, fourth row, fourth column from the right", ja: "左頁、四段目、右から四列目" }, read: "2026-12-09", measured: true },
  build: futowaNiTsuruKatabamiBuild,
});

export const sakaiKatabami = defineCrest({
  id: "sakai-katabami",
  name: { en: "Sakai wood sorrel", ja: "酒井片喰" },
  reading: "さかいかたばみ",
  romaji: "Sakai katabami",
  frame: "ring-medium",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [fam("Sakai", "酒井", "さかい")],
  familySources: [
    { en: "Sakai (Shōnai domain’s Sakai house) — Sakai clan reference, Shōnai wood sorrel",
      ja: "酒井（庄内藩主の酒井家） — 「酒井氏」の項、庄内片喰", url: "https://de.wikipedia.org/wiki/Sakai_%28Klan%29" },
  ],
  aliases: ["酒井かたばみ"],
  construction: { en: "Three broad heart-shaped leaves reach close to the inner edge of the ring. A pointed white stamen sits under each leaf’s notch.", ja: "幅広いハート形の葉を輪の内側の近くに三枚並べ、各葉の切れ込みの下に先のとがった白いしべを置きます。" },
  measured: "The three broad leaf outlines and pointed rays share one set of angles. The round band has an even width.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, third row, first column from the right: 酒井かたばみ", ja: "右頁、三段目、右から一列目「酒井かたばみ」" }, read: "2026-11-26", measured: true },
  build(c) {
    sakaiKatabamiBuild(c, c.ring("ring-medium"));
  },
});

export const mitsuWariKatabami = defineCrest({
  id: "mitsu-wari-katabami",
  name: { en: "Three split wood-sorrel leaves", ja: "三つ割り片喰" },
  reading: "みつわりかたばみ",
  romaji: "mitsu wari katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリかたばみ"],
  construction: { en: "Three heart-shaped leaves turn inward from round hearts along the enclosing circle. Cut-off petals show to either side of each leaf.", ja: "外周に沿う丸い中心から、ハート形の葉を三枚内側に向けます。各葉の両側に、円で切った花びらを見せます。" },
  measured: "The three hearts and the clipped side leaves repeat by thirds around the same circle.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, second row, first column from the right: 三ッワリかたばみ", ja: "右頁、二段目、右から一列目「三ッワリかたばみ」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuWariKatabamiBuild(c);
  },
});
