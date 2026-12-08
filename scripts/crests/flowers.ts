// Crests of flowers seen from the front: plum, cherry, bellflower, wood sorrel, chrysanthemum.
import { C0, CX, CY, Path, bearing, circle, polar } from "../construct/geo.ts";
import type { Pt } from "../construct/geo.ts";
import { RING_GAP, WEIGHT } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { DEG, disc, onPage, toPath } from "../construct/compass.ts";
import type { Placing, V } from "../construct/compass.ts";
import { katabamiBuild as katabami3, kenKikyoBuild, kenKatabamiBuild, kikyoBuild as kikyo5, sakuraBuild as sakura5, yaeKikyoBuild, yaseKikyoBuild } from "./drawn/plain.ts";
import { maruNiUmeBachiBuild } from "./drawn/maru-ni-ume-bachi.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

/** The plum bowl's five discs on a circle, and the sunburst in the middle where there is one; `petal`, `middle` and `blocks` are fractions of `reach`. */
const umeBuild = (c: Parameters<(typeof umeBachi)["build"]>[0], reach: number, petal = 0.365, middle = 0.1, blocks = [0.135, 0.26, 0.31]): void => {
  const petalR = reach * petal;
  const d = reach - petalR;
  c.guideCircle(C0, reach);
  c.guideCircle(C0, d);
  c.guideSpokes(5, 0, reach);
  for (const a of [0, 72, 144, 216, 288]) {
    c.group(() => {
      c.guideCircle(polar(d, a), petalR);
      c.fill("plum", circle(polar(d, a), petalR));
    });
  }
  // The middle: a small disc, and ten short blocks round it that widen outwards, the five between the petals the longer. Three
  // circles about the centre bound the blocks: each block's corners are on two of them, and its edges are ruled corner to corner.
  for (const k of blocks) c.guideCircle(C0, reach * k);
  c.group(() => {
    c.fill("plum", circle(C0, reach * middle));
    for (let i = 0; i < 10; i += 1) {
      const a = 36 * i;
      const to = reach * (i % 2 === 1 ? blocks[2] : blocks[1]);
      c.fill("plum", new Path().M(polar(reach * blocks[0], a - 9)).L(polar(to, a - 7)).L(polar(to, a + 7)).L(polar(reach * blocks[0], a + 9)).Z());
    }
  });
};

/** The plain plum bowl, measured from the 1892 book: five discs of 34 on a circle of 66 and a disc of 26 between them, the reach 100. */
const plainUmeBuild = (c: Parameters<(typeof umeBachi)["build"]>[0], reach: number): void => {
  const placing: Placing = { k: reach / 100 };
  const petal = (deg: number): V => [66 * Math.sin(deg * DEG), 66 * Math.cos(deg * DEG)];
  c.guideCircle(C0, reach);
  c.guideCircle(C0, 66 * placing.k);
  c.guideSpokes(5, 0, reach);
  c.guideCircle(C0, 26 * placing.k);
  c.guideCircle(onPage(petal(0), placing), 34 * placing.k);
  for (const a of [0, 72, 144, 216, 288]) c.fill("plum", toPath([disc(petal(a), 34)], placing));
  c.fill("plum", toPath([disc([0, 0], 26)], placing));
};

export const umeBachi = defineCrest({
  id: "ume-bachi",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, third row, second column from the right: ほしむめばち (星梅鉢, five discs round a plain middle disc)", ja: "左頁、三段目、右から二列目「ほしむめばち」（星梅鉢。五つの円が、中に何もない円を囲む図）" }, read: "2026-12-07", measured: true },
  name: { en: "Plum bowl", ja: "梅鉢" },
  reading: "うめばち",
  romaji: "umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [
    fam("Sugawara (Tenjin shrines)", "菅原", "すがわら"), fam("Fukuda", "福田", "ふくだ"), fam("Yokoyama", "横山", "よこやま"),
    fam("Nishikawa", "西川", "にしかわ"),
    fam("Fukui", "福井", "ふくい"),
    fam("Yoshimura", "吉村", "よしむら"),
  ],
  familySources: [
    { en: "Sugawara (Sugawara-descended houses and the Tenmangū tradition) — Numata, Japanese Heraldry, plum chapter, cited by Kanazawa City Library",
      ja: "菅原（菅原氏の流れをくむ家と天満宮の信仰） — 金沢市図書館の調べ方案内が引く沼田頼輔『日本紋章学』梅の章", url: "https://crd.ndl.go.jp/reference/entry/index.php?id=1000361639&page=ref_view" },
    { en: "Fukuda (Genji, line not recorded) · Yokoyama (Sugawara clan) — Numata, Japanese Heraldry, frame 298",
      ja: "福田（源氏、系統不明）、横山（菅原氏） — 沼田頼輔『日本紋章学』298コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/298" },
    { en: "Nishikawa (Fujiwara) — Japanese Heraldry (1926), frame 298",
      ja: "西川（藤原氏） — 『日本紋章学』（1926年）298コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/298" },
    { en: "Fukui — Japanese Heraldry (1926), frame 298",
      ja: "福井 — 『日本紋章学』（1926年）298コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/298" },
    { en: "Yoshimura — Heta, Hizen, weak, the Saga branch's adoption of the crest according to Shiroishi Town",
      ja: "吉村 — 肥前の辺田、弱い根拠、白石町が伝える佐賀の一系統の採用", url: "https://www.town.shiroishi.lg.jp/jyuumin/manabu/yukari/_1156.html" },
    { en: "Yoshimura — Heta, Hizen, weak, family account of the adoption of the plum bowl",
      ja: "吉村 — 肥前の辺田、弱い根拠、梅鉢の採用を記した家伝", url: "https://note.com/umi_yama_hiroshi/n/n6c350cbbe6fd" },
  ],
  aliases: ["plum blossom", "ume", "tenjin"],
  measured: "The plain 梅鉢 of the 1892 crest book (frame 24, row 3, column 3 from the left of the left page), its six circles fitted by least squares: the five discs of radius 50.4 on a circle of radius 98.1 and a middle disc of radius 38.3, so in a reach of 100 the discs are 34 on 66 and the middle disc 26.",
  construction: {
    en: "Five equal discs on a circle round the centre, each a little apart from its neighbours, and in the middle a plain disc three quarters of one of them across.",
    ja: "同じ大きさの円を五つ、中心のまわりの円の上に、隣どうしが少し離れるように並べます。中央には、そのうちの一つの4分の3ほどの大きさの無地の円を置きます。",
  },
  build(c) {
    plainUmeBuild(c, 90);
  },
});

export const kagaUmebachi = defineCrest({
  id: "kaga-umebachi",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, second row, second column from the right: 加賀むめばち", ja: "左頁、二段目、右から二列目「加賀むめばち」" }, read: "2026-12-07", measured: true },
  name: { en: "Kaga plum bowl", ja: "加賀梅鉢" },
  reading: "かがうめばち",
  romaji: "kaga umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [fam("Maeda", "前田", "まえだ")],
  familySources: [
    { en: "Maeda (Kaga Maeda house) — Nagoya City Library, Nakagawa ward local history",
      ja: "前田（加賀前田家） — 名古屋市図書館「中川区風土記・加賀梅鉢と校章」", url: "https://www.library.city.nagoya.jp/img/guide/ondoku/text_nakagawa_201403.pdf#page=1" },
  ],
  aliases: ["kaga plum", "maeda plum", "plum blossom with a sunburst"],
  measured: "The 加賀梅鉢 of the 1892 crest book (frame 24, row 2, column 3 from the left of the left page), its circles fitted by least squares: the five discs of radius 50.8 on a circle of radius 102.6, a middle disc of radius 20.5, so in a reach of 100 the discs are 33 on 67 and the middle disc 13; the longer blocks of the sunburst reach 38 and the shorter 32, from 16 out. The book draws the blocks as pointed fans in outline, drawn here as flat-ended blocks.",
  construction: {
    en: "Five equal discs on a circle round the centre, and in the middle a disc with ten short blocks round it that widen outwards, the five that point between the petals the longer.",
    ja: "同じ大きさの円を五つ、中心のまわりの円の上に並べます。中央に円を置き、そのまわりに、外へ向かって広がる短い台形を十個並べます。そのうち、花びらの間に向く五つは、ほかの五つより長くします。",
  },
  build(c) {
    umeBuild(c, 90, 0.33, 0.13, [0.16, 0.32, 0.38]);
  },
});

export const maruNiUmeBachi = defineCrest({
  id: "maru-ni-ume-bachi",
  name: { en: "Plum bowl in a circle", ja: "丸に梅鉢" },
  reading: "まるにうめばち",
  romaji: "maru ni umebachi",
  frame: "ring-medium",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [fam("Maeda", "前田", "まえだ")],
  aliases: ["plum in ring"],
  measured: "The 丸にむめばち of the 1892 crest book (frame 24, left page, row 4, column 1 from the right), its circles fitted by least squares on points read off the cell's printed lines: the five discs of radius 46.6 on a circle of radius 86.1, a middle circle of radius 23.0, the ring's two lines at 138.7 and 157.8, so in a reach of 100 the discs are 35 on 65 and the middle circle 17. Between each pair of discs the book draws a small pentagon, point outwards, its base on the middle circle's printed line. Read from the five together it is regular: a fit of its point (41.1 out on average, 38.1 to 45.1 over the five) and its base gives corners 9.7 from a point 31.8 out, and the widths across its shoulders (9.3 to 9.75 each side) give 9.4 to 10.0, so in a reach of 100 its corners are drawn on a circle of radius 7.5 struck about a point 24 out, its point 31.5 out. The five drawn pentagons differ by a few units, some taller, some tilted. In the book the pentagons' bases touch the middle circle's line; here the middle disc is that circle less half a white line, which leaves about one white line between it and each base. The book's middle circle sits 2.8 below the ring's centre (2.1 in a reach of 100); ours is centred. The book's ring is thinner than the package's: about 0.06 of the diameter between the middles of its lines (ours 0.087), and its discs reach about 0.84 of the ring's outer radius (ours 0.79, by the package's ring rule). The right-hand disc is drawn a little nearer the centre than the other four; the five are made the same. The small dots at the centres are compass marks and are left out. Wikimedia Commons pictures were looked at for comparing only; no number is taken from them.",
  construction: {
    en: "Inside a ring about a tenth of the diameter thick, five equal discs on a circle round the centre, a small disc in the middle, and between neighbouring discs a small regular pentagon pointing outwards, its corners on a small struck circle, its base a white line clear of the middle disc.",
    ja: "直径の約10分の1の太さの輪の中に、同じ大きさの円を五つ、中心のまわりの円の上に並べます。中央に小さな円を置き、となり合う円の間には、先を外に向けた小さな正五角形を一つずつ、中央の円から少し離して置きます。正五角形の角は、コンパスで描いた小さな円の上にとります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, fourth row, first column from the right: 丸にむめばち (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から一列目「丸にむめばち」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    maruNiUmeBachiBuild(c, inner - RING_GAP);
  },
});

/** The mountain cherry of the 1892 book: five notched petals, thirty rays and a ringed middle. */
const sakuraBuild = (c: Parameters<(typeof umeBachi)["build"]>[0], reach: number): void => sakura5(c, "cherry", reach);

export const yamazakura = defineCrest({
  id: "yamazakura",
  name: { en: "Mountain cherry", ja: "山桜" },
  reading: "やまざくら",
  romaji: "yamazakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["sakura", "cherry blossom"],
  construction: {
    en: "Five petals round a small disc ringed with a white line. Each petal is a large circle centred on its axis with a small circle either side of its tip, notched by two lines from a point on the axis to where the small circles cross the large one. Neighbouring petals meet where their large circles cross, and a short white line runs in from there. Thirty thin white rays, six to a petal, run out from the ring and end in a small dot.",
    ja: "白い線で囲んだ小さな円のまわりに、花びらを五枚並べます。花びらは、花びらの中心線の上に中心を置いた大きな円でつくり、先の両側には小さな円を一つずつ置きます。先には、中心線の上の一点から、小さな円が大きな円と交わるところへ二本の線を引いて、切れ込みを入れます。となり合う花びらは、大きな円が交わるところで出会い、そこから内側へ短い白い線を入れます。白い輪から外へ、細い白い線を三十本（花びら一枚に六本）伸ばし、それぞれの先を小さな点で終えます。",
  },
  measured: "The 山さくら of the 1892 crest book, in a reach of 100 (the petals' farthest point). Its outline was read from the cell, the five petals laid over each other and mirrored into one (rule 16), and the construction fitted to that one petal: the two overlap on 98.8 percent of their area. The petal's side is a circle of 37.3 about a point on its axis 62 out (least squares, rms 0.3), its tip two circles of 9.7 whose centres are 90.3 out and 9.5 degrees either side of the axis, and its notch two lines from a point on the axis 89.7 out (the fit used lines touching the tip circles; they are drawn to where the tip circles cross the side circle, which turns them by under 1 degree and leaves no stub of the side circle); the petals then meet 58 out, and the book's line between them runs in to 51 to 54 (read on two of the five), drawn to 52. The book has thirty rays (counted on circles 25 to 40 out); they end 48 out in a dot about 1.35 times the line's width, drawn as a dot of 1.1 at the end of a white line of the package's hair. The book spaces them unevenly, 7 to 16 degrees apart; they are drawn 12 degrees apart, six to a petal and mirrored about its axis. The ring in the middle is 10.9 to the middle of its line; in the book it sits 2.7 off the flower's centre, here on it. The book's five petals differ in area by up to 12 percent, the two lower ones 4 to 7 percent above the mean and the upper three 3 to 4 percent below it; each is drawn as the mean. The book's flower is turned 2 degrees; here a petal stands upright. Inside 52 the petals are one black area, so the flower is drawn as one piece (its petal's circles struck at each of the five turns), not as five pieces turned. The drawing before had three stamens ending in dots on each petal, like the book's 細川さくら, not this cell; nothing of it is kept. No number is taken from a Wikimedia Commons picture.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, third row, third column from the right: 山さくら", ja: "右頁、三段目、右から三列目「山さくら」" }, read: "2026-12-06", measured: true },
  build(c) {
    sakuraBuild(c, 90);
  },
});

export const maruNiYamazakura = defineCrest({
  id: "maru-ni-yamazakura",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 37 has no cherry in a ring. Its cherry is the package's 山桜 yamazakura, measured from its cell, frame 37, right page, third row, third column (山さくら), set in the package's medium ring (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。37コマに、輪に入った桜はありません。桜はこのパッケージの「山桜」で、紋帳の「山さくら」（37コマ、右頁、三段目、右から三列目）から測った形です。このパッケージの中輪（ルール6）に入れています。",
  },
  name: { en: "Mountain cherry in a circle", ja: "丸に山桜" },
  reading: "まるにやまざくら",
  romaji: "maru ni yamazakura",
  frame: "ring-medium",
  motifs: [{ motif: "cherry", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["sakura in ring"],
  construction: {
    en: "The mountain cherry inside a ring about a tenth of the diameter thick.",
    ja: "直径の約10分の1の太さの輪の中に山桜を収めます。",
  },
  measured: "The flower is the 山桜 above, measured from its cell in frame 37 (right page, third row, third column from the right: 山さくら), inside the package's medium ring.",
  build(c) {
    const inner = c.ring("ring-medium");
    sakuraBuild(c, inner - RING_GAP);
  },
});

/** A bellflower: five broad petals with a point at the tip, parted by thin white lines, round a small black disc. */
const kikyoBuild = (c: Parameters<(typeof umeBachi)["build"]>[0], reach: number): void => kikyo5(c, "bellflower", reach);

export const kikyo = defineCrest({
  id: "kikyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 40 and 41 draw no plain bellflower alone. Its petals are built as those of 土岐ききやう (frame 40, right page, first row, fourth column), the nearest cell, round a smaller centre ringed in white. No record says its numbers were measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。40コマと41コマに、桔梗だけの図はありません。花びらは、いちばん近い図の「土岐ききやう」（40コマ、右頁、一段目、右から四列目）と同じ作り方で、まん中は白い輪で囲んだ小さめの丸です。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Bellflower", ja: "桔梗" },
  reading: "ききょう",
  romaji: "kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 5, arrangement: "radial" }],
  families: [
    fam("Toki", "土岐", "とき"), fam("Akechi", "明智", "あけち"),
    fam("Ota", "太田", "おおた"),
    fam("Okada", "岡田", "おかだ"),
    fam("Saito", "斎藤", "さいとう"),
    fam("Takada", "高田", "たかだ"),
    fam("Yamaguchi", "山口", "やまぐち"),
    fam("Yokoyama", "横山", "よこやま"),
    fam("Oishi", "大石", "おおいし"),
  ],
  familySources: [
    { en: "Ota (Seiwa Genji, Yorimitsu line) · Okada (Seiwa Genji, Mitsumasa line) · Saito (Fujiwara, Toshihito line) · Takada (Seiwa Genji, Yorimitsu line) · Yamaguchi (Fujiwara branch) — Numata, Japanese Heraldry, frame 310",
      ja: "太田（清和源氏頼光流）、岡田（清和源氏満政流）、斎藤（藤原氏利仁流）、高田（清和源氏頼光流）、山口（藤原氏支流） — 沼田頼輔『日本紋章学』310コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/310" },
    { en: "Yokoyama (Ono clan) — Numata, Japanese Heraldry, frame 311",
      ja: "横山（小野氏） — 沼田頼輔『日本紋章学』311コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/311" },
    { en: "Oishi (Uda Genji, Sasaki junior branch) — Japanese Heraldry (1926), frame 310",
      ja: "大石（宇多源氏佐々木庶流） — 『日本紋章学』（1926年）310コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/310" },
  ],
  aliases: ["platycodon", "balloon flower", "akechi"],
  construction: {
    en: "Five petals. On each side of a petal a round shoulder, the arc of a circle from the notch between petals, and touching it a flatter arc that runs up to the tip, where the two sides meet in a small sharp point; below the notches its sides are ruled to the centre. A white gap parts neighbours, a short white ray runs up the middle of each petal, and in the centre is a plain round disc with a white line round it.",
    ja: "花弁は五枚です。花弁の両側は、花弁の間の切れ込みから始まる円の弧（丸い肩）と、それに接して先まで伸びるゆるい弧でできていて、左右の弧が先で小さく尖って出会います。切れ込みから下の辺は、中心への直線です。隣どうしは白い隙間で分け、各花弁の中央に短い白い線を一本入れます。中心には、白い線で囲んだ丸を置きます。",
  },
  build(c) {
    kikyoBuild(c, 90);
  },
});

export const maruNiKikyo = defineCrest({
  id: "maru-ni-kikyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 40 and 41 have no bellflower in a ring seen from the front: 41 R r1 c4 丸に一ッききやう is one bellflower seen from the side, and 40 R r2 c3 石持ききやう sits in a black disc. Its bellflower is the package's 桔梗 kikyo, whose nearest cell is 土岐ききやう (frame 40, right page, first row, fourth column), set in the package's medium ring (rule 6). Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。40コマと41コマには、正面から見た桔梗を輪に入れた図がありません。41コマ、右頁、一段目、右から四列目の「丸に一ッききやう」は横から見た桔梗、40コマ、右頁、二段目、右から三列目の「石持ききやう」は黒い丸の中の桔梗です。桔梗はこのパッケージの「桔梗」と同じ形で、紋帳でいちばん近い図は「土岐ききやう」（40コマ、右頁、一段目、右から四列目）です。このパッケージの中輪（ルール6）に入れています。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Bellflower in a circle", ja: "丸に桔梗" },
  reading: "まるにききょう",
  romaji: "maru ni kikyō",
  frame: "ring-medium",
  motifs: [{ motif: "bellflower", count: 5, arrangement: "radial" }],
  families: [fam("Toki", "土岐", "とき")],
  aliases: ["toki"],
  construction: {
    en: "The bellflower inside a ring about a tenth of the diameter thick.",
    ja: "直径の約10分の1の太さの輪の中に桔梗を収めます。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    kikyoBuild(c, inner - RING_GAP);
  },
});

export const tokiKikyo = defineCrest({
  id: "toki-kikyo",
  name: { en: "Toki balloon flower", ja: "土岐桔梗" },
  reading: "ときききょう",
  romaji: "Toki kikyō",
  frame: "none",
  motifs: kikyo.motifs,
  families: [fam("Toki", "土岐", "とき")],
  aliases: ["toki bellflower", "toki kikyo"],
  construction: {
    en: "Five broad pointed petals around the Toki crest's large circular heart. Each side of a petal turns from a broad shoulder into a flatter arc up to the tip. A narrow white ray runs along the petal and a ruled gap separates it from each neighbour.",
    ja: "土岐桔梗の大きな円い中心を、先のとがった幅広い花びら五枚で囲みます。花びらの両側は丸い肩からゆるい弧に移り、先端で出会います。花びらには細い白いしべを入れ、隣との間を定規で引いたすき間で分けます。",
  },
  measured: "Frame 40: the heart radius is about 0.15 of the tip reach. Petals are divided into five equal sectors of 72 degrees. The shoulder begins near three fifths of the tip reach, and the short stamen ends a little over one third of the way from the centre. The book's slight asymmetry is regularised.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, first row, fourth column from the right: 土岐ききやう", ja: "右頁、一段目、右から四列目「土岐ききやう」" }, read: "2026-11-25", measured: true },
  build(c) {
    kikyo5(c, "bellflower", 96, true);
  },
});

export const maruNiTokiKikyo = defineCrest({
  id: "maru-ni-toki-kikyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 40 and 41, where the book prints its bellflowers, have no Toki bellflower in a ring. 41 R r1 c4 丸に一ッききやう is one bellflower seen from the side, and 40 R r2 c3 石持ききやう sits in a black disc. The flower is the package's 土岐桔梗 toki-kikyo, measured from 土岐ききやう (frame 40, right page, first row, fourth column from the right), drawn by the same construction at a smaller reach and set in the package's medium ring with the package's white inside it (rule 6), its petal tips at 0.79 of the radius.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の桔梗が並ぶ40コマと41コマには、土岐桔梗を輪に入れた図がありません。41コマ、右頁、一段目、右から四列目の「丸に一ッききやう」は横から見た桔梗、40コマ、右頁、二段目、右から三列目の「石持ききやう」は黒い丸の中の桔梗です。花は、紋帳の「土岐ききやう」（40コマ、右頁、一段目、右から四列目）から測った、このパッケージの「土岐桔梗」です。同じ作図で大きさだけを小さくし、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。花びらの先は、中心から半径の0.79倍のところにあります。",
  },
  name: { en: "Toki balloon flower in a circle", ja: "丸に土岐桔梗" },
  reading: "まるにときききょう",
  romaji: "maru ni Toki kikyō",
  frame: "ring-medium",
  motifs: kikyo.motifs,
  families: [fam("Toki", "土岐", "とき")],
  aliases: ["maru ni toki kikyo", "丸に土岐ききょう"],
  construction: {
    en: "The Toki bellflower, five broad pointed petals round a large circular heart, inside a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "大きな円い中心を、先のとがった幅広い花びら五枚で囲む土岐桔梗を、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: tokiKikyo.source,
  build(c) {
    const inner = c.ring("ring-medium");
    kikyo5(c, "bellflower", inner - RING_GAP, true);
  },
});

export const yaseKikyo = defineCrest({
  id: "yase-kikyo",
  name: { en: "Thin balloon flower", ja: "痩せ桔梗" },
  reading: "やせききょう",
  romaji: "yase kikyō",
  frame: "none",
  motifs: kikyo.motifs,
  families: [],
  aliases: ["slender bellflower", "痩桔梗"],
  construction: {
    en: "Five slender pointed petals, each a lens between two matching circles. A short lens clears the stamen near the foot. The petals stand just clear of the round heart.",
    ja: "細長く先のとがった花びら五枚を置きます。各花びらは、同じ大きさの二つの円が重なった部分の形です。根元には短いレンズ形の白いしべを抜き、円い中心のまわりに細いすき間を残します。",
  },
  measured: "Frame 40: the five narrow petals are about one fifth as wide as the crest radius. The stamen reaches a little over one third of the way out, and the heart radius is about 0.13 of the tip reach. The petals are regularised to 72-degree turns.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, first row, second column from the right: やせききやう", ja: "左頁、一段目、右から二列目「やせききやう」" }, read: "2026-11-25", measured: true },
  build(c) {
    yaseKikyoBuild(c, 96);
  },
});

export const yaeKikyo = defineCrest({
  id: "yae-kikyo",
  name: { en: "Double balloon flower", ja: "八重桔梗" },
  reading: "やえききょう",
  romaji: "yae kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 10, arrangement: "radial" }],
  families: [fam("Harada", "原田", "はらだ")],
  familySources: [
    { en: "Harada (Ōkura clan) — Numata, Japanese Heraldry, frame 311",
      ja: "原田（大蔵氏） — 沼田頼輔『日本紋章学』311コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/311" },
  ],
  aliases: ["double bellflower", "yae bellflower"],
  construction: {
    en: "Five rear petals show between the five broad petals of the front flower. The rear tips reach almost as far as the front ones. A white gap between the layers is struck from larger circles with the same centres as the front petals' shoulders and flanks.",
    ja: "手前の幅広い花びら五枚の間から、奥の花びら五枚が見えます。奥の先端は手前の先端の近くまで伸びます。重なりの白いすき間は、手前の花びらの肩や脇の円と同じ中心を持つ、一回り大きい円から作ります。",
  },
  measured: "Frame 40: the rear petals stand a half sector between the front petals and reach about 0.96 of their radius. The exposed tips are angular and the front shoulders are round. A consistent gap is left where one layer covers the other.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, second row, fourth column from the right: 八重ききやう", ja: "右頁、二段目、右から四列目「八重ききやう」" }, read: "2026-11-25", measured: true },
  build(c) {
    yaeKikyoBuild(c, 96);
  },
});

export const maruNiYaeKikyo = defineCrest({
  id: "maru-ni-yae-kikyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 40 and 41, where the book prints its balloon flowers, have 八重ききやう (frame 40, right page, second row, fourth column) with no ring and one balloon flower seen from the side in a ring (丸に一ッききやう, frame 41, right page, first row, fourth column), but not the double flower in a ring. The motif is the package's 八重桔梗 yae-kikyo, measured from its cell, unchanged but for its size, in the package's medium ring (rule 6), the white inside the ring kept. The front petals' tips touch that white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の桔梗が並ぶ40・41コマには、輪のない「八重ききやう」（40コマ、右頁、二段目、右から四列目）と、横から見た桔梗を一つ輪に入れたもの（「丸に一ッききやう」、41コマ、右頁、一段目、右から四列目）はありますが、輪に入った八重桔梗はありません。図柄は、紋帳の「八重ききやう」から測った、このパッケージの「八重桔梗」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。手前の花びらの先が、輪の内側の白に接しています。",
  },
  name: { en: "Double balloon flower in a circle", ja: "丸に八重桔梗" },
  reading: "まるにやえききょう",
  romaji: "maru ni yae kikyō",
  frame: "ring-medium",
  motifs: yaeKikyo.motifs,
  families: [],
  aliases: ["double bellflower in a ring", "yae bellflower in a circle"],
  construction: { en: "The double balloon flower scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "八重桔梗を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: yaeKikyo.source,
  build(c) {
    const inner = c.ring("ring-medium");
    yaeKikyoBuild(c, inner - RING_GAP);
  },
});

export const kenKikyo = defineCrest({
  id: "ken-kikyo",
  name: { en: "Sword balloon flower", ja: "剣桔梗" },
  reading: "けんききょう",
  romaji: "ken kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 5, arrangement: "radial" }, { motif: "sword", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["sword bellflower", "ken kikyo"],
  construction: {
    en: "Five broad balloon-flower petals with a short white ray in each. A ruled sword point fills each space between two petals. Circles struck beside each petal leave a narrow white gap along the two sides of a blade.",
    ja: "幅広い桔梗の花びら五枚に、短い白いしべを一本ずつ入れます。花びらの間に直線で剣先を描きます。花びらの輪郭に沿う円で、剣の両脇に細い白いすき間を空けます。",
  },
  measured: "Frame 40: the five blades stand halfway between the five petals. The blade point reaches 98 of a petal reach of 100, and its ruled shoulders are about 48 across and 88 out. The paper line follows two adjacent petals.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, fourth row, fourth column from the right: 釼ききやう", ja: "右頁、四段目、右から四列目「釼ききやう」" }, read: "2026-11-25", measured: true },
  build(c) {
    kenKikyoBuild(c, 96);
  },
});

export const maruNiKenKikyo = defineCrest({
  id: "maru-ni-ken-kikyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 剣桔梗 (ken-kikyo), drawn from frame 40, right page, fourth row, fourth column from the right: 釼ききやう. In the plain drawing, the tips of the five petals are farthest from the centre, at 96 page units, the plain drawing's layout circle. The motif is scaled by 75.7 / 96 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は40コマ、右頁、四段目、右から四列目の「釼ききやう」から描いた、このパッケージの「剣桔梗」です。輪のない絵で中心からいちばん遠いのは五枚の花びらの先で、その距離は図の単位で96（輪のない絵の割り付けの円）です。図柄を75.7÷96倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Sword balloon flower in a circle", ja: "丸に剣桔梗" },
  reading: "まるにけんききょう",
  romaji: "maru ni ken kikyō",
  frame: "ring-medium",
  motifs: kenKikyo.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the sword balloon flower. The five sword points stay between the petals and finish just inside the petal tips.",
    ja: "「剣桔梗」を中輪の中に収めます。五つの剣先は花びらの間にあり、花びらの先より少し内側に収まります。",
  },
  source: kenKikyo.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    kenKikyo.build(c);
  },
});

/** Wood sorrel: three hearts, points together at the centre. */
const katabamiBuild = (c: Parameters<(typeof umeBachi)["build"]>[0], reach?: number): void => katabami3(c, "wood-sorrel", reach);

export const katabami = defineCrest({
  id: "katabami",
  name: { en: "Wood sorrel", ja: "片喰" },
  reading: "かたばみ",
  romaji: "katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [
    fam("Okada", "岡田", "おかだ"),
    fam("Kono", "河野", "こうの"),
    fam("Nakamura", "中村", "なかむら"),
    fam("Hasegawa", "長谷川", "はせがわ"),
    fam("Matsuda", "松田", "まつだ"),
    fam("Miyamoto", "宮本", "みやもと"),
    fam("Hattori", "服部", "はっとり"),
    fam("Okubo", "大久保", "おおくぼ"),
    fam("Nishiyama", "西山", "にしやま"),
    fam("Kawashima", "川島", "かわしま"),
    fam("Nishida", "西田", "にしだ"),
  ],
  familySources: [
    { en: "Okada (Seiwa Genji, Mitsumasa line) — Numata, Japanese Heraldry, frame 316",
      ja: "岡田（清和源氏満政流） — 沼田頼輔『日本紋章学』316コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/316" },
    { en: "Kono (Ochi clan) · Nakamura (Fujiwara, Toshihito line) · Hasegawa (Fujiwara, Toshihito line) · Matsuda (Fujiwara, Hidesato line) · Miyamoto (Fujiwara, Toshihito line) — Numata, Japanese Heraldry, frame 317",
      ja: "河野（越智氏）、中村（藤原氏利仁流）、長谷川（藤原氏利仁流）、松田（藤原氏秀郷流）、宮本（藤原氏利仁流） — 沼田頼輔『日本紋章学』317コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/317" },
    { en: "Hattori (Hattori clan) — Japanese Heraldry (1926), frame 317",
      ja: "服部（服部氏） — 『日本紋章学』（1926年）317コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/317" },
    { en: "Okubo (Fujiwara, Utsunomiya branch) · Nishiyama (Fujiwara) — Japanese Heraldry (1926), frame 317",
      ja: "大久保（藤原氏宇都宮支流）、西山（藤原氏） — 『日本紋章学』（1926年）317コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/317" },
    { en: "Kawashima (Uda Genji) — Japanese Heraldry (1926), frame 316",
      ja: "川島（宇多源氏） — 『日本紋章学』（1926年）316コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/316" },
    { en: "Nishida (Fujiwara) — Japanese Heraldry (1926), frame 317",
      ja: "西田（藤原氏） — 『日本紋章学』（1926年）317コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/317" },
  ],
  aliases: ["oxalis", "sorrel"],
  measured: "The 片ばミ of the 1892 crest book (frame 15, left page, fourth row, third column from the right), its lobes fitted by least squares: in a reach of 100, each lobe is a circle of 34 whose centre is 66 from the centre and 25 degrees from the leaf's axis, and the ring at the centre is 19 across to its outside. Ours has lobes of 29 about (±24, 52), the same 34, 66 and 25 in a reach of 100, and a disc of 14 in a white ring to 16, so 19. The book's three sepals stand on the leaves' axes, a short stalk widening to a point, as ours do.",
  construction: {
    en: "Three heart leaves, their points at the centre. A leaf's two round lobes are two circles; its sides are ruled from the centre to touch them. Under the lobes a small white sepal runs down to a plain disc in a white ring at the centre. The leaf on top is built in full, and the other two are built the same way where they stand, clockwise.",
    ja: "心形の葉を三枚、葉先を中心に向けて置きます。葉の丸い裂片は並んだ二つの円で、両脇は中心からその円に接する直線です。裂片の下に、小さな白いがくを、中心の白い輪まで入れます。輪の中は無地の円です。上の葉を先に作図し、残りの二枚は、同じ作り方でその場で時計回りに作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, fourth row, third column from the right: 片ばミ", ja: "左頁、四段目、右から三列目「片ばミ」" }, read: "2026-12-06", measured: true },
  build(c) {
    katabamiBuild(c);
  },
});

export const kenKatabami = defineCrest({
  id: "ken-katabami",
  name: { en: "Sword wood sorrel", ja: "剣片喰" },
  reading: "けんかたばみ",
  romaji: "ken katabami",
  frame: "none",
  motifs: [...katabami.motifs, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [
    fam("Kobayashi", "小林", "こばやし"),
    fam("Sakai", "酒井", "さかい"),
    fam("Sakamoto", "坂本", "さかもと"),
    fam("Hirano", "平野", "ひらの"),
    fam("Matsuoka", "松岡", "まつおか"),
    fam("Hayakawa", "早川", "はやかわ"),
  ],
  familySources: [
    { en: "Sakai (Seiwa Genji branch) · Sakamoto (Seiwa Genji branch) — Numata, Japanese Heraldry, frame 316",
      ja: "酒井（清和源氏支流）、坂本（清和源氏支流） — 沼田頼輔『日本紋章学』316コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/316" },
    { en: "Kobayashi (Fujiwara, Toshihito line) · Hirano (Hata clan) — Numata, Japanese Heraldry, frame 317",
      ja: "小林（藤原氏利仁流）、平野（秦氏） — 沼田頼輔『日本紋章学』317コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/317" },
    { en: "Matsuoka (Seiwa Genji) — Japanese Heraldry (1926), frame 316",
      ja: "松岡（清和源氏） — 『日本紋章学』（1926年）316コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/316" },
    { en: "Hayakawa — Japanese Heraldry (1926), frame 317",
      ja: "早川 — 『日本紋章学』（1926年）317コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/317" },
  ],
  aliases: ["sword sorrel", "剣片ばみ"],
  construction: {
    en: "Three heart-shaped leaves alternate with three blades around the round centre. The upright blade is wide at its ruled point and curves down to a narrow foot. Each leaf ends a white gap short of the blade beside it.",
    ja: "丸い中心のまわりに、ハート形の葉と剣を三つずつ交互に置きます。上を向く剣は定規で引いた先が幅広く、根元に向かって弧で細くなります。葉と剣の間には白いすき間を残します。",
  },
  measured: "Frame 15: the upper blade reaches the outer circle. Its shoulder is about 0.54 of the blade reach across. A leaf stands between each pair of blades and reaches slightly less far. Opposite edges are made symmetric and the three places are set 120 degrees apart.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, first row, fourth column from the right: 剣片ばミ", ja: "左頁、一段目、右から四列目「剣片ばミ」" }, read: "2026-11-25", measured: true },
  build(c) {
    kenKatabamiBuild(c, 96);
  },
});

export const maruNiKenKatabami = defineCrest({
  id: "maru-ni-ken-katabami",
  name: { en: "Sword wood sorrel in a circle", ja: "丸に剣片喰" },
  reading: "まるにけんかたばみ",
  romaji: "maru ni ken katabami",
  frame: "ring-medium",
  motifs: kenKatabami.motifs,
  families: [fam("Kobayashi", "小林", "こばやし")],
  familySources: [
    { en: "Kobayashi (Narusawa, Yamanashi) — Narusawa village history, p. 480",
      ja: "小林（山梨県鳴沢村） — 鳴沢村誌 480ページ", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=20" },
  ],
  aliases: ["ringed sword sorrel", "丸に剣片ばみ"],
  construction: {
    en: "Three heart-shaped leaves and three blades in a circular band. The upright blade reaches almost to the inside of the band, and the other two do the same where they stand.",
    ja: "ハート形の葉と剣を三つずつ輪の中に収めます。上を向く剣は輪の内側の近くまで伸び、残りの二本もそれぞれの位置で同じところまで伸びます。",
  },
  measured: "Frame 15: the blade tips approach the inner ring and the leaves reach almost as far. The printed ring is thin. The package uses a medium ring with the standard 3.5-unit gap at the three blade tips.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, second row, fourth column from the right: 丸に剣片ばミ", ja: "左頁、二段目、右から四列目「丸に剣片ばミ」" }, read: "2026-11-25", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    kenKatabamiBuild(c, inner - RING_GAP);
  },
});

export const maruNiKatabami = defineCrest({
  id: "maru-ni-katabami",
  name: { en: "Wood sorrel in a circle", ja: "丸に片喰" },
  reading: "まるにかたばみ",
  romaji: "maru ni katabami",
  frame: "ring-medium",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [fam("Morita", "森田", "もりた")],
  familySources: [
    { en: "Morita (the surname's recorded crests) — Takazawa, Surname-to-Crest Dictionary, Morita, via the source index",
      ja: "森田（名字別の記録にある家紋） — 高澤等『苗字から引く家紋の事典』森田の項（出典索引経由）", url: "https://folklore2017.com/kamon/kamon2/0337.htm" },
  ],
  aliases: ["sorrel in ring"],
  measured: "The 丸に片ばミ of the 1892 crest book (frame 15, left page, row 3, column 3 from the right), its circles fitted by least squares on points read off the middles of the cell's printed lines: the ring's two lines at 124.7 and 148.6, the six lobes of radius 42.3 on average with centres 75.0 from the centre and 24.8 degrees either side of their leaf's axis, the middle circle 23.0. So the leaves reach 117.3, 0.79 of the ring's outer radius, the same as the package's ring rule, and in a reach of 100 the lobes are 36 on 64 at 25 degrees and the middle circle 20. The lobes are drawn unevenly (radii 39.6 to 44.6, centres 65.8 to 81.5 out, 17.8 to 32.9 degrees off the axis); the upright leaf stands furthest out (its lobes 80 out, the lower leaves' 70 and 75). Fitted the same way, the plain 片ばミ directly below (row 4, the same column), drawn larger, gives 36 on 64 at 27 degrees too, so the ringed crest is read as the plain crest in a ring and keeps the plain crest's leaf, one leaf turned exactly; the plain crest's own note gives 34 on 66 for that cell, and the two would move together. The book's ring is about 0.080 of the diameter thick between the middles of its lines; the package's ring weight, 0.087, is the mean of fifteen ringed cells (construction rule 6). The book's sepals are small arrow-like marks with a notched end; ours are the plain crest's. Wikimedia Commons pictures were looked at for comparing only; no number is taken from them.",
  construction: {
    en: "The wood sorrel inside a ring about a tenth of the diameter thick.",
    ja: "直径の約10分の1の太さの輪の中に片喰を収めます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, third row, third column from the right: 丸に片ばミ", ja: "左頁、三段目、右から三列目「丸に片ばミ」" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    katabamiBuild(c, inner - RING_GAP);
  },
});

/** The sixteenth of a turn each chrysanthemum petal takes, and the sine of half of it. */
const KIKU_STEP = 22.5;
const KIKU_SIN = Math.sin((KIKU_STEP / 2) * (Math.PI / 180));

/** Where the circles (`c1`, `r1`) and (`c2`, `r2`) cross: the crossing to the left of the line from `c1` to `c2`, then the other. */
const crossings = (c1: Pt, r1: number, c2: Pt, r2: number): [Pt, Pt] => {
  const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]);
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const ux = (c2[0] - c1[0]) / d;
  const uy = (c2[1] - c1[1]) / d;
  const m: Pt = [c1[0] + ux * a, c1[1] + uy * a];

  return [
    [m[0] + uy * h, m[1] - ux * h],
    [m[0] - uy * h, m[1] + ux * h],
  ];
};

/**
 * One chrysanthemum petal standing straight up, as the sixteen-division (十六割) lays it out: its two sides run parallel to the
 * spokes a sixteenth of a turn apart, `s` / 2 inside them so that a white line `s` wide parts it from its neighbours, from the
 * circle `r0` to a round tip whose top is at `tip`. The tip is the circle that touches both sides.
 */
const kikuPetal = (r0: number, tip: number, s: number): { path: Path; centre: number; radius: number } => {
  const centre = (tip + s / 2) / (1 + KIKU_SIN);
  const radius = centre * KIKU_SIN - s / 2;
  const cos = Math.cos((KIKU_STEP / 2) * (Math.PI / 180));
  // The sides are the spokes at ±11.25 degrees moved s/2 toward the petal's axis.
  const side = (sign: number, r: number): Pt => {
    const along = polar(r, sign * (KIKU_STEP / 2));
    return [along[0] - sign * (s / 2) * cos, along[1] - (s / 2) * KIKU_SIN];
  };
  // The tip circle touches each side at the foot of the perpendicular from its centre.
  const touch = (sign: number): Pt => polar(radius, sign * (90 + KIKU_STEP / 2), [CX, CY - centre]);
  const base = (sign: number): Pt => side(sign, Math.sqrt(r0 * r0 - (s / 2) * (s / 2)));
  const path = new Path().M(base(-1)).L(touch(-1)).A(radius, 1, 1, touch(1)).L(base(1)).A(r0, 0, 0, base(-1)).Z();

  return { path, centre, radius };
};

/**
 * Where the white line round the centre disc runs, its middle as a share of the petals' reach, read from the 1892 crest book: the
 * printed circle is 12.3 of 94 out in 十六八重きく (frame 40, right page, row 2, column 2 from the right) and 10.5 of 82.5 in 丸にきく
 * (row 3, column 2 from the right).
 */
const KIKU_DISC = 0.13;

/**
 * Sixteen-petal chrysanthemum, as the sixteen-division lays it out: sixteen petals packed edge to edge round a small centre disc, only
 * white lines of the package's hair weight between them, each widening from the centre to a round tip; for the double (八重) form, the
 * round tips of sixteen more petals behind show in the notches between the front tips. As in the book, the front and the back tips reach
 * the same circle, so only the part of a back tip beyond its two neighbours' tips shows.
 */
const kikuBuild = (c: Parameters<(typeof umeBachi)["build"]>[0], reach: number, double: boolean): void => {
  const s = WEIGHT.hair;
  const disc = reach * KIKU_DISC - s / 2;
  const r0 = disc + s;
  const frontTip = reach;
  c.guideCircle(C0, reach);
  c.guideCircle(C0, disc);
  c.guideSpokes(16, KIKU_STEP / 2, reach);
  const front = kikuPetal(r0, frontTip, s);
  c.guideCircle(polar(front.centre, 0), front.radius);
  if (double) {
    // A petal behind, turned half a step: only what lies beyond its two neighbours' tips, kept s clear of them, shows.
    const back = kikuPetal(r0, reach, s);
    const axis = KIKU_STEP / 2;
    const bc = polar(back.centre, axis);
    const left: Pt = [CX, CY - front.centre];
    const right = polar(front.centre, KIKU_STEP);
    const clear = front.radius + s;
    const [, x1] = crossings(bc, back.radius, left, clear);
    const [x2] = crossings(bc, back.radius, right, clear);
    const [v] = crossings(left, clear, right, clear);
    const span = (((bearing(bc, x2) - bearing(bc, x1)) % 360) + 360) % 360;
    c.guideCircle(bc, back.radius);
    const tipOf = new Path().M(x1).A(back.radius, span > 180 ? 1 : 0, 1, x2).A(clear, 0, 0, v).A(clear, 0, 0, x1).Z();
    c.group(() => {
      for (let i = 0; i < 16; i += 1) c.fill("chrysanthemum", tipOf.rotate(i * KIKU_STEP));
    });
  }
  c.group(() => {
    for (let i = 0; i < 16; i += 1) c.fill("chrysanthemum", front.path.rotate(i * KIKU_STEP));
  });
  c.fill("chrysanthemum", circle(C0, disc));
};

export const jurokuYaeGiku = defineCrest({
  id: "juroku-yae-giku",
  measured: "The 十六八重きく of the 1892 crest book (frame 40, right page, row 2, column 2 from the right), read along the sixteen petals' axes and the sixteen lines between them, in units where the flower's outer edge is 94 out: the front tips and the back tips both reach about 94 on average, so both are set on the layout circle, and the back tips show only beyond the two front tips beside them. The printed circle round the centre disc is 12.3 out, 0.13 of the reach: ours puts the middle of the white line round the disc there. The petals are laid out by the sixteen-division (十六割), each side parallel to a spoke, as in the published drawing. The book's flower is drawn freehand, about 4 of those units wider than it is tall; ours is round. A white line is the package's hair weight. Wikimedia Commons pictures were looked at for comparing only; no number is taken from them.",
  name: { en: "Sixteen-petal chrysanthemum", ja: "十六八重表菊" },
  reading: "じゅうろくやえおもてぎく",
  romaji: "jūroku yae omote-giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [fam("The Imperial House of Japan", "皇室", "こうしつ")],
  aliases: ["imperial seal", "chrysanthemum seal", "kikka monsho", "kiku", "Kiku-mon", "Imperial Seal of Japan", "Chrysanthemum Seal"],
  construction: {
    en: "The sixteen-division: sixteen petals packed edge to edge round a small centre disc, each petal's two sides parallel to spokes a sixteenth of a turn apart with a thin white line between neighbours, and each ending in a round tip, the circle that touches both sides and reaches the outer circle. Sixteen petals behind, turned half a petal, reach the same circle, so only their tips show, in the notches between the front tips.",
    ja: "十六割で割り付けます。中心の小さな円のまわりに花弁を16枚すき間なく並べ、各花弁の両側を22.5度ずつ離した放射線に平行にとって隣との間に細い白線を残し、先は両側に接する円で丸く収めて、外の円まで届かせます。半枚ずらした後ろの16枚の花弁も同じ円まで届くので、表の花弁の先と先の間の切れ込みに、後ろの花弁の先だけがのぞきます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, second row, second column from the right: 十六八重きく (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から二列目「十六八重きく」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  build(c) {
    kikuBuild(c, 96, true);
  },
});

export const maruNiKiku = defineCrest({
  id: "maru-ni-kiku",
  measured: "The 丸にきく of the 1892 crest book (frame 40, right page, row 3, column 2 from the right), read along the petals' axes and the lines between them, in units where the middle of the ring's outer printed line is 96.6 out: the printed circle round the centre disc is 10.5 out, 0.13 of the petals' reach as in 十六八重きく, where ours puts the middle of the white line round the disc. The book's petal tips touch the ring's inner line, 82.5 out, so its petals reach 0.85 of the ring's radius and its ring is 0.073 of the diameter between the middles of its lines: in the cell the petals touch a thinner ring. Ours keeps the package's ring (0.087) and the white gap inside it, as rule 6 keeps them for every ringed crest, so its petals reach 0.79 and stand clear of the ring. The petals are the single row of the sixteen-division, a white line of the package's hair weight between them. No Wikimedia Commons picture of this crest was found.",
  name: { en: "Chrysanthemum in a circle", ja: "丸に菊" },
  reading: "まるにきく",
  romaji: "maru ni kiku",
  frame: "ring-medium",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["kiku in ring"],
  construction: {
    en: "A single row of sixteen petals, as the sixteen-division lays them out, round a small centre disc, scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.",
    ja: "中心の小さな円のまわりに、十六割で並べた一重の花弁16枚を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, third row, second column from the right: 丸にきく (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から二列目「丸にきく」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    kikuBuild(c, inner - RING_GAP, false);
  },
});

export const maruNiJurokuYaeGiku = defineCrest({
  id: "maru-ni-juroku-yae-giku",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 39 and 40 have no double chrysanthemum in a ring; the ringed 丸にきく (frame 40, right page, third row, second column) is the single row of petals, the package's 丸に菊 maru-ni-kiku. Its chrysanthemum is the package's 十六八重表菊 juroku-yae-giku, measured from frame 40, right page, second row, second column (十六八重きく), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6), as 丸に菊 is.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。39コマと40コマに、八重の菊を輪に入れた図はありません。輪に入った「丸にきく」（40コマ、右頁、三段目、右から二列目）は花びらが一重で、このパッケージの「丸に菊」にあたります。菊は、紋帳の「十六八重きく」（40コマ、右頁、二段目、右から二列目）から測った、このパッケージの「十六八重表菊」です。大きさだけを変え、「丸に菊」と同じように、このパッケージの中輪（ルール6）の中に、輪の内側の白を残して入れています。",
  },
  name: { en: "Sixteen-petal chrysanthemum in a circle", ja: "丸に十六八重表菊" },
  reading: "まるにじゅうろくやえおもてぎく",
  romaji: "maru ni jūroku yae omote-giku",
  frame: "ring-medium",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["juroku yae giku in ring", "chrysanthemum seal in ring"],
  construction: {
    en: "The sixteen-petal double chrysanthemum, its sixteen front petals and the tips of the sixteen behind them, scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.",
    ja: "十六八重表菊（表の花びら16枚と、その後ろの16枚の先）を、直径の約10分の1の太さの輪の中いっぱいに縮めて収め、輪の内側に細い白をそろえて残します。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    kikuBuild(c, inner - RING_GAP, true);
  },
});
