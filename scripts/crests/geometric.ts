// Crests made of circles, bars, squares and triangles: no leaf or flower, only the compass and the ruler.
import { RING_GAP } from "../construct/builder.ts";
import { discsBuild, hikiryoBuild, izutsuBuild, matsukawaBuild, wariBishiBuild } from "./drawn/families.ts";
import { igetaBuild } from "./drawn/igeta.ts";
import { kagomeBuild, takedaBuild, wachigaiBuild } from "./drawn/plain.ts";
import { nagatoMitsuBoshiIchiBuild } from "./drawn/hoshi.ts";
import { C0, CX, CY, Path, R, circle, lerp, ngonPoints, poly } from "../construct/geo.ts";
import type { V } from "../construct/compass.ts";
import type { Builder } from "../construct/builder.ts";
import { SHINSEN_MONCHO, READ } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

const rect = (x0: number, y0: number, x1: number, y1: number): Path => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);

/** A plus-shaped cross of arm width `w` reaching `reach` from the centre. */
const cross = (w: number, reach: number): Path =>
  poly([[CX - w / 2, CY - reach], [CX + w / 2, CY - reach], [CX + w / 2, CY - w / 2], [CX + reach, CY - w / 2], [CX + reach, CY + w / 2], [CX + w / 2, CY + w / 2], [CX + w / 2, CY + reach], [CX - w / 2, CY + reach], [CX - w / 2, CY + w / 2], [CX - reach, CY + w / 2], [CX - reach, CY - w / 2], [CX - w / 2, CY - w / 2]]);

export const janome = defineCrest({
  id: "janome",
  name: { en: "Snake's eye", ja: "蛇の目" },
  reading: "じゃのめ",
  romaji: "janome",
  frame: "none",
  motifs: [{ motif: "snake-eye", count: 1, arrangement: "single" }],
  families: [fam("Kato", "加藤", "かとう")],
  familySources: [
    { en: "Kato (Kiyomasa and the Hiroshima Katō household) — Yatsushiro City Museum, Katō jinbaori",
      ja: "加藤（加藤清正と広島の加藤家） — 八代市立博物館「黒羅紗地蛇目紋陣羽織」", url: "https://www.city.yatsushiro.kumamoto.jp/museum/search/dtl.jsp?cgid=83&kid=94583&searchstr=" },
  ],
  aliases: ["bull's eye", "ring", "target"],
  construction: {
    en: "A thick ring: a disc with a round hole in the middle, the hole four tenths of the disc across.",
    ja: "太い輪です。円の中央に丸い穴をあけ、穴の直径を円の10分の4にします。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the outer edge of its outer circle (160.5 px = 96 units): the hole's radius to the middle of its line is 37.5 (ours 38.4), 0.39 of the disc across (0.40 ours); the print's hole stands 2.9 units off the middle of its disc. Within the working line of 3 units or 10%.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, second row, first column counted from the right: じやの目 (the same crest; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "左頁、二段目、右から一列目「じやの目」（同じ紋。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    c.guideCircle(C0, R);
    c.guideCircle(C0, R * 0.4);
    c.fill("snake-eye", circle(C0, R).join(circle(C0, R * 0.4)), "evenodd");
  },
});

export const maruNiJanome = defineCrest({
  id: "maru-ni-janome",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 42, where the book prints its snake's eyes, has the snake's eye alone (じやの目, left page, second row, first column from the right), seven of them and others, but none in a ring; frame 15's 蛇の目輪 (right page, fourth row, third column from the right) is a ring alone, not a snake's eye in a ring. The motif is the package's 蛇の目 janome, compared with that じやの目 cell, unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). Its disc, 96 in radius in the plain drawing (the layout circle), is scaled to 0.79 of the radius, so it stands 75.7 from the centre, the package's ring clearance, at the ring's white. Its hole, 0.40 of the disc as the package's compass construction has it (checked against the cell's 0.39), becomes 30.28.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の蛇の目が並ぶ42コマには、蛇の目だけの図（「じやの目」、左頁、二段目、右から一列目）や、七つ蛇の目などはありますが、輪に入った蛇の目はありません。15コマの「蛇の目輪」（右頁、四段目、右から三列目）は輪だけの図で、蛇の目を輪に入れた図ではありません。図柄は、その「じやの目」のコマと見比べた、このパッケージの「蛇の目」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。輪のない「蛇の目」の絵では、外側の円の半径は96で、図の円と同じです。長さはどれも図の単位です。これを0.79倍に縮めるので、円の縁は中心から75.7、つまりこのパッケージが輪の内側に残す白の縁に来ます。穴の半径は、このパッケージのコンパスの作図では外側の円の半径の0.40です（紋帳の図の0.39と見比べて確かめました）。縮めたあとは30.28になります。",
  },
  name: { en: "Snake's eye in a circle", ja: "丸に蛇の目" },
  reading: "まるにじゃのめ",
  romaji: "maru ni janome",
  frame: "ring-medium",
  motifs: janome.motifs,
  families: [],
  aliases: ["ringed snake's eye", "丸にじゃの目"],
  construction: { en: "The snake's eye scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "蛇の目を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: janome.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    janome.build(c);
  },
});

export const maruNiJuji = defineCrest({
  id: "maru-ni-juji",
  name: { en: "Cross in a circle", ja: "丸に十字" },
  reading: "まるにじゅうじ",
  romaji: "maru ni jūji",
  frame: "ring-thin",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }],
  families: [fam("Shimazu", "島津", "しまづ")],
  aliases: ["shimazu cross", "島津十文字"],
  construction: {
    en: "A cross whose four arms reach the ring, the arms as thick as the ring, which is about a tenth of the diameter.",
    ja: "十字の四本の腕を輪まで伸ばし、腕の太さを輪と同じ（直径の約10分の1）にします。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the outer edge of its ring (157.8 px = 96 units): the arms are 35.0 across (ours 17.0) and the ring 16.7 to the middle of its inner line (ours 16.8). The same cell is the source of maru-ni-jumonji, drawn with the thick arms. Over the working line of 3 units or 10%: a redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, fourth row, second column counted from the right: 丸ニ十文字 (the same crest; maru-ni-jumonji is also drawn from this cell; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "左頁、四段目、右から二列目「丸ニ十文字」（同じ紋。丸に十文字もこの図をもとに描いています。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    c.ring("ring-medium");
    const w = 17;
    c.guideLine([CX, CY - R], [CX, CY + R]);
    c.guideLine([CX - R, CY], [CX + R, CY]);
    c.fill("cross", cross(w, R - 8));
  },
});

export const ichimonjiMitsuboshi = defineCrest({
  id: "ichimonji-mitsuboshi",
  name: { en: "One bar over three stars", ja: "一文字に三つ星" },
  reading: "いちもんじにみつぼし",
  romaji: "ichimonji ni mitsuboshi",
  frame: "none",
  motifs: [
    { motif: "star", count: 3, arrangement: "triangle" },
    { motif: "bar", count: 1, arrangement: "single" },
  ],
  families: [
    fam("Mori (Choshu)", "毛利", "もうり"),
    fam("Watabe", "渡部", "わたべ"),
  ],
  familySources: [
    { en: "Watabe — Aizu domain household, weak, recorded in the 1833 register of retainers, volume 87",
      ja: "渡部 — 会津藩士の一戸、弱い根拠、『諸士系譜』巻87", url: "https://adeac.jp/city-aizuwakamatsu/texthtml/d100010/mp010010-100000/ht114650" },
    { en: "Watabe — Aizu domain household, weak, Japanese historical surname register summary",
      ja: "渡部 — 会津藩士の一戸、弱い根拠、会津藩士名簿の翻刻", url: "https://www.kishimotoyoshinobu.com/%E4%BC%9A%E6%B4%A5%E8%97%A9%EF%BC%92/" },
  ],
  aliases: ["mori", "mouri", "ichimonji mitsuboshi", "一文字三つ星"],
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "left page, fourth row, third column counted from the right: 長門三ッ星一の字 (the same cell as nagato-mitsu-boshi-ichi-no-ji; measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から三列目「長門三ッ星一の字」（長門三つ星一の字と同じ図。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-07", measured: true },
  measured: "The book has this crest as 長門三ッ星一の字 (Nagato mitsuboshi ichi no ji, the three stars and one of Nagato, the Mōri house's province), and the package draws that cell as 長門三つ星一の字 (nagato-mitsu-boshi-ichi-no-ji). This crest uses the same drawing and construction; its sizes are those in the note of nagato-mitsu-boshi-ichi-no-ji, measured from this same cell. Its earlier drawing, measured from present-day pictures, is no longer used.",
  construction: {
    en: "Set three equal discs on an equilateral triangle, one above two, about 6 of white between them. Over them put a bar with a shallow sagging top, a rising bottom edge and rounded ends, wider than the discs and clear of the top disc.",
    ja: "同じ大きさの円を三つ、正三角形の頂点に、上に一つ、下に二つ並べます。円と円のすき間は約6です。その上に、円の直径より長い棒を、上の円から離して置きます。棒は、上の辺が少し下に曲がり、下の辺が中ほどで上がり、両端は丸くします。",
  },
  build: nagatoMitsuBoshiIchiBuild,
});

/** 六文銭's coins, `k` page units to one of the book's: a coin's radius is 24, its white ring runs from 19 to 22, and its hole is 16 square. */
const rokuMonSenBuild = (c: Builder, k: number): void => {
  const at = (x: number, y: number): V => [CX + x * k, CY - y * k];
  for (const y of [24, -24]) c.guideLine(at(-48, y), at(48, y));
  for (const x of [-48, 0, 48]) c.guideLine(at(x, -24), at(x, 24));
  // Clockwise from the top: the coin above the centre and the one at the top right are each built in full; the other four are built where they stand.
  const places: [number, number][] = [[0, 24], [48, 24], [48, -24], [0, -24], [-48, -24], [-48, 24]];
  places.forEach(([x, y], i) => {
    const m = at(x, y);
    if (i < 2) for (const r of [24, 22, 19]) c.guideCircle(m, r * k);
    const hole = at(x - 8, y + 8);
    const far = at(x + 8, y - 8);
    c.group(() => c.fill("coin", circle(m, 24 * k).join(circle(m, 22 * k)).join(circle(m, 19 * k)).join(rect(hole[0], hole[1], far[0], far[1])), "evenodd"));
  });
};

export const rokumonsen = defineCrest({
  id: "roku-mon-sen",
  name: { en: "Six coins", ja: "六文銭" },
  reading: "ろくもんせん",
  romaji: "rokumonsen",
  frame: "none",
  motifs: [{ motif: "coin", count: 6, arrangement: "rows" }],
  families: [fam("Sanada", "真田", "さなだ")],
  aliases: ["six mon", "rokumon-sen", "sanada coins", "Rokumonsen", "Sanada crest"],
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, third row, second column from the right: 六文銭 (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から二列目「六文銭」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-07", measured: true },
  measured: "The six coins of the 1892 crest book (frame 45, row 3, column 3 from the left of the right page), each ring fitted by least squares: a coin's outer circle line of radius 51.7 and its inner one of 41.0, the lines 4.7 thick so that the edge is at 54, the centres 105.7 apart so that the coins touch, and the square 32 across its outer edge. Here a coin's radius is 24: a rim 2 thick, the white between the book's two circles from 19 to 22, and the hole 16 across, a third of the coin.",
  construction: {
    en: "Six coins in two rows of three, each touching its neighbours. A coin is a disc with a narrow white ring inside its edge, a black rim outside it, and a square hole a third of its width.",
    ja: "円形の銭を二段に三枚ずつ、隣どうしが接するように並べます。銭は黒い円で、縁の内側に細い白い輪を入れ、その外側が黒い縁になります。中央には、幅の3分の1の四角い穴をあけます。",
  },
  build(c) {
    // One unit is 1.2 of the page's.
    rokuMonSenBuild(c, 1.2);
  },
});

export const maruNiRokuMonSen = defineCrest({
  id: "maru-ni-roku-mon-sen",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 45, where the book prints its coins, has 六文銭 (right page, third row, second column) with no ring, and none of its coin crests is in a ring. The motif is the package's 六文銭 roku-mon-sen, measured from that cell, unchanged but for its size, in the package's medium ring (rule 6), the white inside the ring kept. The outer edges of the four corner coins, the farthest points from the centre, stand at that white, 0.4 inside it, so that every circle is a whole number of hundredths.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の銭が並ぶ45コマには「六文銭」（右頁、三段目、右から二列目）がありますが、輪はなく、輪に入った銭の紋もありません。図柄は、紋帳の「六文銭」から測った、このパッケージの「六文銭」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。四すみの銭の外の縁（中心からいちばん遠いところ）は、輪の内側の白から0.4だけ内側にあります。どの円の大きさも100分の1単位の整数になるようにするためです。",
  },
  name: { en: "Six coins in a circle", ja: "丸に六文銭" },
  reading: "まるにろくもんせん",
  romaji: "maru ni rokumonsen",
  frame: "ring-medium",
  motifs: rokumonsen.motifs,
  families: [],
  aliases: ["six mon in a ring", "six coins in a ring", "maru ni rokumon-sen"],
  construction: { en: "The six coins scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "六文銭を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: rokumonsen.source,
  build(c) {
    const inner = c.ring("ring-medium");
    // The corner coins reach their centre's 48 by 24 plus a radius of 24. The scale is the largest whole hundredth that keeps them
    // inside the ring's white, so every circle and the holes fall on the page's hundredths.
    rokuMonSenBuild(c, Math.floor((100 * (inner - RING_GAP)) / (Math.hypot(48, 24) + 24)) / 100);
  },
});


export const takedaBishi = defineCrest({
  id: "takeda-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints these four lozenges only in a ring, 丸に武田ひし (frame 43, right page, fourth row, second column from the right). This is that cell's lozenges without the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の武田菱は、輪に入った「丸に武田ひし」（43コマ、右頁、四段目、右から二列目）だけです。この紋は、その図の菱を輪なしで描いたものです。",
  },
  name: { en: "Takeda lozenges", ja: "武田菱" },
  reading: "たけだびし",
  romaji: "Takeda-bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 4, arrangement: "quartered" }],
  families: [
    fam("Takeda", "武田", "たけだ"),
    fam("Minami", "南", "みなみ"),
    fam("Kurihara", "栗原", "くりはら"),
  ],
  familySources: [
    { en: "Takeda (Kai Takeda house, Seiwa Genji, Yoshimitsu line) — Yamanashi Prefectural Library, origins of the Takeda lozenge",
      ja: "武田（甲斐武田氏。清和源氏義光流） — 山梨県立図書館「武田菱の由来について知りたい」", url: "https://crd.ndl.go.jp/reference/entry/index.php?id=1000000862&page=ref_view" },
    { en: "Minami — Nanbu clan cadet lines, Nanbu retainer genealogies",
      ja: "南 — 南部氏の支流、南部藩士の系譜", url: "https://komonjokan.net/cgi-bin/komon/kirokukan/kirokukan_view.cgi?code_no=57191&mode=details" },
    { en: "Kurihara (Seiwa Genji, Takeda branch) — Japanese Heraldry (1926), frame 652",
      ja: "栗原（清和源氏武田支流） — 『日本紋章学』（1926年）652コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/652" },
  ],
  aliases: ["takeda", "wari-bishi", "four lozenges", "Takeda-bishi"],
  construction: {
    en: "A lozenge three wide to two high, cut into four like lozenges by a narrow white cross that runs parallel to its sides.",
    ja: "横3に対して縦2の菱形を、辺と平行な細い白い十字で、同じ形の四つの菱に分けます。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the lozenge's side corners (126 px = 93 units, our width): the half height is 72.3 (ours 61.5), so the lozenge is 0.78 high to wide where our one is 0.66; the book's lozenge is five wide to four high, as wari-bishi's. Over the working line of 3 units or 10%: a redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, fourth row, second column counted from the right: 丸に武田ひし (the lozenges without the ring; the same motif as wari-bishi; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "右頁、四段目、右から二列目「丸に武田ひし」（輪を除いた菱の部分。割菱と同じ図柄。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    takedaBuild(c, "diamond", R);
  },
});

export const mitsuUroko = defineCrest({
  id: "mitsu-uroko",
  name: { en: "Three scales", ja: "三つ鱗" },
  reading: "みつうろこ",
  romaji: "mitsu uroko",
  frame: "none",
  motifs: [{ motif: "scale", count: 3, arrangement: "triangle" }],
  families: [
    fam("Hojo (Kamakura)", "北条", "ほうじょう"),
    fam("Fukushima", "福島", "ふくしま"),
    fam("Okumura", "奥村", "おくむら"),
    fam("Uehara", "上原", "うえはら"),
    fam("Koga", "古賀", "こが"),
  ],
  familySources: [
    { en: "Fukushima (Seiwa Genji) · Okumura (Taira) · Uehara (Taira) · Koga (Ryū clan) — Japanese Heraldry (1926), frame 701",
      ja: "福島（清和源氏）、奥村（平氏）、上原（平氏）、古賀（劉氏） — 『日本紋章学』（1926年）701コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/701" },
  ],
  aliases: ["hojo", "triforce", "triangles"],
  construction: {
    en: "An equilateral triangle halved on each side; the three corner triangles are drawn and the middle one is left open.",
    ja: "正三角形の各辺の中点を結び、三つの角の三角形だけを描いて、中央の逆三角形は空けておきます。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the circle through its three corners (153 px = 92 units): the base is 163.6 (ours 159.3), the height 134.1 (ours 138.0) and the base angles 58.6 degrees (60). Just over the working line of 3 units (4.3 and 3.9, 3%): a marginal redraw candidate; the print's triangle may be a little flat by hand.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, second row, second column counted from the right: 三ッうろこ (the same crest; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "左頁、二段目、右から二列目「三ッうろこ」（同じ紋。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    const pts = ngonPoints(3, 92, 0);
    const [a, b, d] = pts;
    const mids = [lerp(a, b, 0.5), lerp(b, d, 0.5), lerp(d, a, 0.5)];
    c.stepRound(92);
    c.fill("scale", poly([a, mids[0], mids[2]]));
    c.fill("scale", poly([b, mids[1], mids[0]]));
    c.fill("scale", poly([d, mids[2], mids[1]]));
  },
});

export const maruNiMitsuUroko = defineCrest({
  id: "maru-ni-mitsu-uroko",
  name: { en: "Three scales in a circle", ja: "丸に三つ鱗" },
  reading: "まるにみつうろこ",
  romaji: "maru ni mitsu uroko",
  frame: "ring-medium",
  motifs: [{ motif: "scale", count: 3, arrangement: "triangle" }],
  families: [fam("Hojo (Odawara)", "後北条", "ごほうじょう")],
  aliases: ["hojo ring"],
  construction: {
    en: "The three scales set inside a ring of about a tenth of the diameter, the triangle's corners a finger's width off it.",
    ja: "直径の約10分の1の太さの輪の中に、三つ鱗を、角が輪に触れないよう少し離して収めます。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the outer edge of its ring (155.7 px = 96 units): the triangle's base is 144.3 (ours 121.6), its height 116.0 (ours 105.3) and the circle through its corners 80.4 (ours 70.2); the ring is 10.6 to the middle of its inner line (ours 16.8, the package's shared ring weight, not counted). Over the working line of 3 units or 10%: a redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, third row, second column counted from the right: 丸に三ッ鱗 (the same crest; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "左頁、三段目、右から二列目「丸に三ッ鱗」（同じ紋。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    const inner = c.ring("ring-medium");
    const pts = ngonPoints(3, inner - 9, 0);
    const [a, b, d] = pts;
    const mids = [lerp(a, b, 0.5), lerp(b, d, 0.5), lerp(d, a, 0.5)];
    c.stepRound(inner - 9);
    c.fill("scale", poly([a, mids[0], mids[2]]));
    c.fill("scale", poly([b, mids[1], mids[0]]));
    c.fill("scale", poly([d, mids[2], mids[1]]));
  },
});

export const niHikiryo = defineCrest({
  id: "ni-hikiryo",
  name: { en: "Two bars in a circle", ja: "丸に二つ引両" },
  reading: "まるにふたつひきりょう",
  romaji: "maru ni futatsu hikiryō",
  frame: "ring-medium",
  motifs: [{ motif: "line", count: 2, arrangement: "rows" }],
  families: [fam("Ashikaga", "足利", "あしかが")],
  aliases: ["ashikaga", "two lines", "futatsu-hikiryo"],
  construction: {
    en: "Two level bars across a ring about a tenth of the diameter thick, each bar a little thicker than the white between them.",
    ja: "直径の約10分の1の太さの輪に、横棒を二本渡します。棒は、間の白より少し太くします。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the outer edge of its ring (158.8 px = 96 units): a bar is 31.4 across (ours 26.0), the bars' middles stand 30.2 from the middle (ours 23.5) and the white between the bars is 29.0 (ours 21.0); the ring is 26.9 to the middle of its inner line (ours 16.8, the shared ring weight, not counted). The print's ring is plainly wider than ours, and its bars and whites are not equal sevenths. Over the working line of 3 units or 10%: a redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "left page, fourth row, third column counted from the right: 七ッワリ二ッ引 (a ring and two bars; the label says divided in seven; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "左頁、四段目、右から三列目「七ッワリ二ッ引」（輪に二本の棒。名前には「七ッワリ」とあります。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    c.ring("ring-medium");
    const h = 26;
    // Half of the chord the ring's outer circle cuts from a level line at height `y`: a bar ends on that circle, under the ring.
    const half = (y: number): number => Math.sqrt(R * R - (y - CY) ** 2);
    for (const y of [CY - 23.5, CY + 23.5]) {
      const [top, foot] = [y - h / 2, y + h / 2];
      c.guideLine([CX - R, top], [CX + R, top]);
      c.guideLine([CX - R, foot], [CX + R, foot]);
      c.fill("line", new Path().M([CX - half(top), top]).L([CX + half(top), top]).A(R, 0, 1, [CX + half(foot), foot]).L([CX - half(foot), foot]).A(R, 0, 1, [CX - half(top), top]).Z());
    }
  },
});

export const igeta = defineCrest({
  id: "igeta",
  name: { en: "Well frame", ja: "井桁" },
  reading: "いげた",
  romaji: "igeta",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [
    fam("Sumitomo", "住友", "すみとも"), fam("Tsutsui", "筒井", "つつい"),
    fam("Nagai", "永井", "ながい"),
  ],
  familySources: [
    { en: "Nagai — Japanese Heraldry (1926), frame 610",
      ja: "永井 — 『日本紋章学』（1926年）610コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/610" },
  ],
  aliases: ["well curb", "ido-gata"],
  construction: {
    en: "Rule two pairs of broad rails on opposite slants. Cut the end of each rail parallel to the other pair, so the ends form steps at the corners and leave a small diamond of paper in the middle. The book's width and height give a ratio of about 1.24, and the opening takes up about 39% of the width and 38% of the height. We use exact opposite slopes of 39°, making the four ends the same. In the slanting grid, the inner and outer edges are 24 and 54 units from the centre and the ends are at 68, giving an opening about 40% of the width and of the height as built (75.2 of 189.6 and 61 of 153.4), a little squarer than the print's 39% and 38%. The rail width of 30 slanting units, the 14-unit end step and the 39° slope are chosen to fit the print's 315 by 254 pixels and its 124 by 96 opening, not read as printed figures. The farthest corners set the scale to the 96-unit layout circle.",
    ja: "太い材を二本ずつ、左右に傾けて組みます。材の端を、交わる材と平行に切ると、四隅が段になり、中央に小さな菱形の空きが残ります。紋帳の図は横が縦の約1.24倍で、中央の空きは全体の横の約39%、縦の約38%です。斜めの辺は約37〜40度なので、左右とも39度にそろえ、四隅の段も同じ形にしました。斜めの目盛りで中心から材の内側まで24、外側まで54、端まで68とし、空きは作図では全体の横・縦とも約40%（189.6のうち75.2、153.4のうち61）で、紋帳の約39%・38%より少し正方形に近くなります。材の幅30、端の段14、傾き39度は、紋帳の図の約315×254ピクセルと、中央の空き約124×96に合わせて決めた値で、紋帳に印刷された数字ではありません。最も外側の角が半径96の外円に届く大きさにします。",
  },
  measured: "Frame 6, right page, first row, third column. The printed frame spans about 315 by 254 pixels and its opening about 124 by 96. The long edges rise about 37–40°.",
  note: {
    en: "The frame's proportions, opening and ends follow the cell; the rail width, end step and slope are chosen and are listed with the construction.",
    ja: "紋帳の図に合わせた比率、空き、端です。材の幅、端の段、傾きは決めた値で、作図の説明に書きました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "right page, first row, third column from the right: 井げた", ja: "右頁、一段目、右から三列目「井げた」" }, read: "2026-12-08", measured: true },
  build(c) {
    igetaBuild(c, "well-frame", R);
  },
});

export const maruNiIgeta = defineCrest({
  id: "maru-ni-igeta",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 6 has no plain well frame in a ring, and its 丸に組合いげた (right page, fourth row, third column: interlaced well frames in a ring) is another crest. Its well frame is the package's 井桁 igeta, whose cell is frame 6, right page, first row, third column (井げた), set in the package's medium ring (rule 6). In the plain drawing the farthest points are the four side corners, 96 from the centre; here they stand 75.7 out, 3.5 inside the ring's white (ring radii 96 and 79.2), and the top and bottom corners 61.6.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。6コマには輪に入った井桁だけの図がなく、同じ6コマの右頁、四段目、右から三列目の「丸に組合いげた」は別の紋です。このパッケージの「井桁」（6コマ、右頁、一段目、右から三列目「井げた」）をそのまま、このパッケージの中輪（ルール6）に入れます。輪のない絵でいちばん遠いのは左右の四つの角で、中心から96です。ここでは中心から75.7、輪の内側の白（輪の半径は96と79.2）の3.5手前に来ます。上下の角は61.6です。",
  },
  name: { en: "Well frame in a circle", ja: "丸に井桁" },
  reading: "まるにいげた",
  romaji: "maru ni igeta",
  frame: "ring-medium",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["igeta ring"],
  construction: {
    en: "The stepped well frame, wider than it is tall, inside a ring about a tenth of the diameter thick.",
    ja: "横が縦より長い段のある井桁を、直径の約10分の1の太さの輪の中に収めます。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    igetaBuild(c, "well-frame", inner - RING_GAP);
  },
});

export const kagome = defineCrest({
  id: "kagome",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: it is not on the か pages (frames 15 to 19) nor in the table of contents. It is a plain geometric construction: two equal triangles, one point up and one point down. Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。「か」の頁（15〜19コマ）にも目次にもありません。同じ大きさの正三角形を上向きと下向きに重ねた、簡単な作図です。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Basket eye", ja: "籠目" },
  reading: "かごめ",
  romaji: "kagome",
  frame: "none",
  motifs: [{ motif: "hexagram", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hexagram", "six-pointed star", "basket weave"],
  construction: {
    en: "Two equilateral triangles of the same size, one point up and one point down, drawn as lines of one weight.",
    ja: "同じ大きさの正三角形を二つ、一つは頂点を上に、一つは下に向けて重ね、同じ太さの線で描きます。",
  },
  build(c) {
    kagomeBuild(c, "hexagram", R);
  },
});

export const wachigai = defineCrest({
  id: "wachigai",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the two linked rings alone nowhere; its 丸に輪ちがひ (frame 15, right page, second row, first column from the right), the package's maru-ni-wachigai, has them in a ring, and its other linked rings are other forms. This is that cell's two rings without the outer ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳に、二つの輪だけを組み合わせた図はありません。「丸に輪ちがひ」（15コマ、右頁、二段目、右から一列目。このパッケージの「丸に輪違い」）は輪に入った形で、ほかの輪違いの図は形がちがいます。この紋は、その図の二つの輪を、まわりの輪なしで描いたものです。",
  },
  name: { en: "Linked rings", ja: "輪違い" },
  reading: "わちがい",
  romaji: "wachigai",
  frame: "none",
  motifs: [{ motif: "linked-rings", count: 2, arrangement: "crossed" }],
  families: [
    fam("Itakura", "板倉", "いたくら"), fam("Hatakeyama", "畠山", "はたけやま"),
    fam("Kawamura", "川村", "かわむら"),
  ],
  familySources: [
    { en: "Kawamura — Japanese Heraldry (1926), frame 697",
      ja: "川村 — 『日本紋章学』（1926年）697コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/697" },
  ],
  aliases: ["interlocked rings", "two rings"],
  construction: {
    en: "Two equal rings whose centres are a little over a third of the diameter apart; each passes over the other at one crossing and under it at the other.",
    ja: "同じ大きさの輪を二つ、中心を直径の3分の1強だけ離して重ね、二か所の交点で、一方は上、もう一方は下を通します。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the two rings' outer left and right edges (261.8 px = 186 units, our width): the centres are 45.9 apart (ours 55.7), the outer radius 68.3 (65.3), the inner radius 47.1 (51.8) and the band 21.2 (13.4). Over the working line of 3 units or 10%: a redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, second row, first column counted from the right: 丸に輪ちがひ (the two rings without the outer ring; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "右頁、二段目、右から一列目「丸に輪ちがひ」（外の輪を除いた二つの輪。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    wachigaiBuild(c, "linked-rings", R);
  },
});

export const maruNiKagome = defineCrest({
  id: "maru-ni-kagome",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has no basket eye, in a ring or not. It is a plain geometric construction, two equal triangles, one point up and one point down, set in the package's medium ring (rule 6). Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳には、輪があってもなくても籠目はありません。同じ大きさの正三角形を上向きと下向きに重ねた簡単な作図で、このパッケージの中輪（ルール6）に入れています。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Japanese Crest Maru ni Kagome, read along the upright and level lines through the centre in its own units: the ring's outer radius 382 and its thickness 67 (0.088 of the diameter, the package's 0.087), the star's points 305 from the centre, 10 inside the ring, and each band 44 wide, 0.144 of the star's radius, so the inner triangles are 0.71 of the outer ones.",
  name: { en: "Basket eye in a circle", ja: "丸に籠目" },
  reading: "まるにかごめ",
  romaji: "maru ni kagome",
  frame: "ring-medium",
  motifs: [{ motif: "hexagram", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hexagram in ring", "ringed basket eye"],
  construction: {
    en: "The basket eye inside a ring about a tenth of the diameter thick, its six points a narrow white line from the ring.",
    ja: "直径の約10分の1の太さの輪の中に籠目を収め、六つの角を、輪から細い白線一本分だけ離します。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    // The picture's bands are 0.144 of the star's radius wide, so the inner triangles are 0.71 of the outer ones.
    kagomeBuild(c, "hexagram", inner - RING_GAP, 71);
  },
});

export const maruNiWachigai = defineCrest({
  id: "maru-ni-wachigai",
  measured: "The ringed linked rings of the 1892 crest book (frame 15, 丸に輪ちがひ), read along the level line through the centre: the two rings stand side by side on it and reach a narrow white line from the ring at each side; of the room inside the ring, their centres are 0.36 either side of the middle, their outer edges 0.64 across the radius and their bands 0.13 wide. The book draws them in outline with a thin ring; the ring here is the package's measured one.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, second row, first column counted from the right: 丸に輪ちがひ (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から一列目「丸に輪ちがひ」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ },
  name: { en: "Linked rings in a circle", ja: "丸に輪違い" },
  reading: "まるにわちがい",
  romaji: "maru ni wachigai",
  frame: "ring-medium",
  motifs: [{ motif: "linked-rings", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["linked rings in ring", "two rings in a circle"],
  construction: {
    en: "The linked rings inside a ring about a tenth of the diameter thick, the two rings a narrow white line from it at the sides.",
    ja: "直径の約10分の1の太さの輪の中に輪違いを収め、二つの輪の左右の端を、外の輪から細い白線一本分だけ離します。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    // The book's ringed crest sets the rings further apart than the crest with no ring: of the room inside the ring, their centres 0.36 either side of the middle and their outer edges 0.64 across the radius.
    wachigaiBuild(c, "linked-rings", inner - RING_GAP, { half: 36, outer: 64, inner: 51 });
  },
});

export const mitsuBoshi = defineCrest({
  id: "mitsu-boshi",
  measured: "Measured from the book's cell, in its pixels, at the middle of the printed lines, each circle fitted by least squares: the three circles are 65.1, 65.2 and 65.3 in radius, and their centres stand 131.7, 136.8 and 131.4 apart, where two radii make 130.4, so each circle touches the other two (the widest white, 6.4, is the print's wobble). The print's lower pair leans 3 degrees. The drawing makes the three equal and each touching the other two, one straight up, so their centres are alternate points of the circle of 0.536 and each disc is 0.464 across the radius of the circle through their outer edges.",
  name: { en: "Three stars", ja: "三つ星" },
  reading: "みつぼし",
  romaji: "mitsuboshi",
  frame: "none",
  motifs: [{ motif: "star", count: 3, arrangement: "triangle" }],
  families: [
    fam("Kawamura", "川村", "かわむら"),
    fam("Koizumi", "小泉", "こいずみ"),
  ],
  familySources: [
    { en: "Kawamura (Fujiwara) · Koizumi (Fujiwara) — Japanese Heraldry (1926), frame 202",
      ja: "川村（藤原氏）、小泉（藤原氏） — 『日本紋章学』（1926年）202コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/202" },
  ],
  aliases: ["three stars", "three discs", "mitsuboshi"],
  construction: {
    en: "Three discs of one size set like the character 品, one above two, each touching the other two: their centres are alternate points of a circle, the compass stepped round it from the top, and each disc's radius is half the distance between two of those points, so each pair touches at one point and all three reach the outer circle.",
    ja: "同じ大きさの円を三つ、品の字に並べます（上に一つ、下に二つ）。どの円も、ほかの二つとふれ合います。中心は、ひとつの円周上に、コンパスを同じ幅のまま12時から時計回りに進めて印をつけた六つの点のうち、一つおきの三点です。円の半径は、その三点のうち二点の間の長さの半分なので、どの二つの円も一点で接し、三つとも外円に届きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "left page, second row, fourth column counted from the right: 三ッほし (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から四列目「三ッほし」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-07", measured: true },
  build(c) {
    // Three equal circles that each touch the other two: their centres make an equilateral triangle whose side is two radii.
    const r = 100 / (1 + 2 / Math.sqrt(3));
    discsBuild(c, "star", R, { n: 3, ring: (2 * r) / Math.sqrt(3), r });
  },
});

export const maruNiMitsuBoshi = defineCrest({
  id: "maru-ni-mitsu-boshi",
  measured: "Measured from the book's cell, in its pixels, the outer edge of the outer circle 151.8 from the centre: the ring 24.4 wide (0.161 of the outer radius, near the package's 0.175, which is kept) to the middle of its inner line; the three discs 48.8 across the radius (0.32 of the outer radius), their centres 66.2 from the middle (0.436), so their outer edges reach 115 from the middle, a white of 12.4 inside the ring. The three are set 120 degrees apart, one straight up, as the print is a few degrees out.",
  name: { en: "Three stars in a circle", ja: "丸に三つ星" },
  reading: "まるにみつぼし",
  romaji: "maru ni mitsuboshi",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 3, arrangement: "triangle" }],
  families: [fam("Abe", "阿部", "あべ")],
  familySources: [
    { en: "Abe (Narusawa, Yamanashi) — Narusawa village history, p. 481",
      ja: "阿部（山梨県鳴沢村） — 鳴沢村誌 481ページ", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=21" },
  ],
  aliases: ["three stars ring", "mitsuboshi in ring"],
  construction: {
    en: "Three discs set like the character 品 inside a ring about a tenth of the diameter thick, each disc 0.42 across the radius of the circle through their outer edges, with a clear white between them and the ring.",
    ja: "直径の約10分の1の太さの輪の内側に、三つの円を品の字に並べます。円の半径は、三つの円の外側を通る円の半径の0.42で、円と輪の間には白を広めに残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "right page, second row, first column counted from the right: 丸ニ三ッ星 (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から一列目「丸ニ三ッ星」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    c.ring("ring-medium");
    discsBuild(c, "star", 72.7, { n: 3, ring: 57.6, r: 42.4 });
  },
});

export const shichiyo = defineCrest({
  id: "shichiyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's seven-disc crests are other forms, such as いんよう七ッほし (frame 10, right page, fourth row, second column) and ともゑ七ッほし (frame 11, right page, fourth row, fourth column); there is no plain seven luminaries. It is a plain geometric construction of seven discs. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の七つの丸の紋は、「いんよう七ッほし」（10コマ、右頁、四段目、右から二列目）や「ともゑ七ッほし」（11コマ、右頁、四段目、右から四列目）のような別の形で、ふつうの七曜はありません。七つの丸を並べた簡単な作図です。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  name: { en: "Seven luminaries", ja: "七曜" },
  reading: "しちよう",
  romaji: "shichiyō",
  frame: "none",
  motifs: [{ motif: "star", count: 7, arrangement: "ring" }],
  families: [
    fam("Ishikawa", "石川", "いしかわ"), fam("Wada", "和田", "わだ"),
    fam("Hoshino", "星野", "ほしの"),
  ],
  familySources: [
    { en: "Ishikawa (Seiwa Genji, Yorichika line) · Wada (Taira, Yoshifumi line) — Numata, Japanese Heraldry, frame 198",
      ja: "石川（清和源氏頼親流）、和田（平氏良文流） — 沼田頼輔『日本紋章学』198コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/198" },
    { en: "Hoshino (Uda Genji) — Japanese Heraldry (1926), frame 198",
      ja: "星野（宇多源氏） — 『日本紋章学』（1926年）198コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/198" },
  ],
  aliases: ["seven stars", "seven discs", "shichiyou"],
  construction: {
    en: "A disc with six more round it, all of one size: the compass is stepped round the circle of 0.675 from the top to mark the six centres, and each disc is 0.325 across the radius, so each stands a narrow white from its neighbours and from the middle one.",
    ja: "同じ大きさの円を七つ、一つを中央に、六つをそのまわりに置きます。半径0.675の円の上に、コンパスを同じ幅のまま12時から時計回りに進めて六つの中心を印します。円の半径はどれも0.325で、となりの円や中央の円との間に細い白を残します。",
  },
  build(c) {
    // Measured from a public picture of the crest (Wikimedia Commons, Shichiyoumon): discs 0.328 of the outer circle, the six 0.673 out.
    discsBuild(c, "star", R, { n: 6, ring: 67.5, r: 32.5, centre: 32.5 });
  },
});

export const maruNiKuyo = defineCrest({
  id: "maru-ni-kuyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has 九曜 (frame 10, right page, first row, third column) without a ring, and its other nine-disc crests are other forms; none is in a ring. It is a plain geometric construction of nine discs, set in the package's medium ring (rule 6). Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にあるのは輪のない「九曜」（10コマ、右頁、一段目、右から三列目）と、ほかの形の九曜だけで、輪に入った九曜はありません。九つの丸を並べた簡単な作図で、このパッケージの中輪（ルール6）に入れています。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  name: { en: "Nine luminaries in a circle", ja: "丸に九曜" },
  reading: "まるにくよう",
  romaji: "maru ni kuyō",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 9, arrangement: "ring" }],
  families: [],
  aliases: ["nine stars ring", "kuyo ring", "kuyou in a circle"],
  construction: {
    en: "A large disc with eight smaller discs round it, each a narrow white from its neighbours and from the large one, laid out inside a ring about a tenth of the diameter thick.",
    ja: "大きな円のまわりに小さな円を八つ並べ、となりどうしの間にも大きな円との間にも細い白を残します。これを、直径の約10分の1の太さの輪の内側に割り付けます。",
  },
  build(c) {
    // The nine discs as a ringed sheet of crests shows them: the large one 0.44 of the circle, the eight 0.27 across and 0.73 out.
    const inner = c.ring("ring-medium");
    discsBuild(c, "star", inner - RING_GAP, { n: 8, ring: 73, r: 27, centre: 44 });
  },
});

export const maruNiHitotsuHikiryo = defineCrest({
  id: "maru-ni-hitotsu-hikiryo",
  measured: "Measured from the book's cell, the outer edge of the outer circle 158.2 pixels from the centre: the ring 0.24 of the outer radius from its outer edge to the middle of its inner line (thicker than the package's 0.175), and the bar 75 pixels across between the middle of its two lines, 0.474 of the outer radius. The bar runs into the ring, as printed, so the ring and the bar are one black piece.",
  name: { en: "One bar in a circle", ja: "丸に一つ引両" },
  reading: "まるにひとつひきりょう",
  romaji: "maru ni hitotsu hikiryō",
  frame: "ring-medium",
  motifs: [{ motif: "line", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hitotsu-hikiryo", "one line", "one bar"],
  construction: {
    en: "One level bar across the middle of a ring about an eighth of the diameter thick, the bar twice as thick as the ring. The bar runs into the ring, so the two are one black piece.",
    ja: "直径の約8分の1の太さの輪に、真ん中を通る横棒を一本渡します。棒の太さは輪の約2倍です。棒は輪までのびて、輪と一つの黒い形になります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "left page, first row, fourth column counted from the right: 丸ニ一ッ引 (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から四列目「丸ニ一ッ引」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    hikiryoBuild(c, "line", [0], 45.5, 23);
  },
});

export const maruNiMitsuHikiryo = defineCrest({
  id: "maru-ni-mitsu-hikiryo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's ringed three bars are 丸ニ立三ッ引 (frame 43, left page, second row, third column), upright, and 丸ニ□三ッ引 (third row, third column), its bars clear of the ring: other forms. It is a plain geometric construction of three level bars, set in the package's medium ring (rule 6). Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の輪に入った三つ引は、縦の「丸ニ立三ッ引」（43コマ、左頁、二段目、右から三列目）と、棒が輪から離れた「丸ニ□三ッ引」（三段目、右から三列目）で、どちらも別の形です。横の棒を三本並べた簡単な作図で、このパッケージの中輪（ルール6）に入れています。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Three bars in a circle", ja: "丸に三つ引両" },
  reading: "まるにみつひきりょう",
  romaji: "maru ni mitsu hikiryō",
  frame: "ring-medium",
  motifs: [{ motif: "line", count: 3, arrangement: "rows" }],
  families: [fam("Miura", "三浦", "みうら")],
  familySources: [
    { en: "Miura (Sagami Miura line. Also recorded at Narusawa) — Narusawa village history, pp. 476–478",
      ja: "三浦（相模の三浦氏の流れ。鳴沢村にも記録がある） — 鳴沢村誌 476〜478ページ", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=18" },
  ],
  aliases: ["mitsu-hikiryo", "three lines", "three bars"],
  construction: {
    en: "Three level bars across a ring about a tenth of the diameter thick, each bar a little thinner than the white between them.",
    ja: "直径の約10分の1の太さの輪に、横棒を三本渡します。棒は、間の白より少し細くします。",
  },
  build(c) {
    // Measured from a public picture of the crest (Wikimedia Commons, Japanese Crest Maru ni mitu Hiki): bars 0.22 of the radius thick, 0.455 apart.
    hikiryoBuild(c, "line", [-44, 0, 44], 21.5);
  },
});

export const maruNiWariBishi = defineCrest({
  id: "maru-ni-wari-bishi",
  measured: "Measured from the book's cell 丸に武田ひし, in its pixels, the outer edge of the outer circle 149.6 from the centre. The ring is 20.8 wide (0.139 of the outer radius, thinner than the package's 0.175) from its outer edge to the middle of its inner line. The lozenge's side corners stand 122 from the centre and its top and bottom corners 97 (outer edges of the printed lines): 0.815 and 0.648 of the outer radius. The white between two lozenges is 7.5 across from the middle of one printed line to the middle of the other. The cell's ring and lozenge are a little off round and off square; the drawing makes both symmetric, the ring 13.3 wide on the 96 of the layout circle and the lozenge's side corners 78 from the centre.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, fourth row, second column counted from the right: 丸に武田ひし, four lozenges in a ring (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「丸に武田ひし」、輪の中の四つの菱（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Split lozenge in a circle", ja: "丸に割菱" },
  reading: "まるにわりびし",
  romaji: "maru ni wari-bishi",
  frame: "ring-medium",
  motifs: [{ motif: "diamond", count: 4, arrangement: "quartered" }],
  families: [],
  aliases: ["maru ni takeda-bishi", "丸に武田菱", "four lozenges in a circle"],
  construction: {
    en: "A lozenge five wide to four high, cut into four like lozenges by a narrow white cross that runs along its sides, laid out inside a ring about a fourteenth of the diameter thick.",
    ja: "横5に対して縦4の菱形を、辺と平行な細い白い十字で、同じ形の四つの菱に分けます。これを、直径の約14分の1の太さの輪の内側に割り付けます。",
  },
  build(c) {
    c.ring("ring-medium", R, 13.3);
    wariBishiBuild(c, "diamond", 78);
  },
});

export const matsukawaBishi = defineCrest({
  id: "matsukawa-bishi",
  measured: "Measured from the book's cell, in its pixels, the outer edge of the outline: the middle lozenge's side corners 151.7 from the middle, its sides rising 0.61 of the way across (0.65 above and 0.57 below in the print, read as even); the other two lozenges alike, their side corners 80.5 from the upright line and 67 above and below the middle, their sides 0.68 of the way across (the print's 0.69 above, 0.67 below), their far corners 122 above and below (the print's 126 and 118). In parts of 100 for the middle lozenge's corner: centres 44.2 out, corners 53.1 wide, 36.3 high, the middle one 61.0 high.",
  name: { en: "Pine-bark lozenge", ja: "松皮菱" },
  reading: "まつかわびし",
  romaji: "matsukawa-bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 3, arrangement: "stacked" }],
  families: [
    fam("Ichikawa", "市川", "いちかわ"), fam("Ogawa", "小川", "おがわ"), fam("Miura", "三浦", "みうら"),
    fam("Yamanaka", "山中", "やまなか"),
    fam("Nagata", "永田", "ながた"),
    fam("Osawa", "大沢", "おおさわ"),
  ],
  familySources: [
    { en: "Ichikawa (Seiwa Genji, Yoshimitsu line, Ogasawara branch) · Ogawa (Seiwa Genji, Yoshimitsu line) · Miura (Taira, Yoshifumi line) — Numata, Japanese Heraldry, frame 656",
      ja: "市川（清和源氏義光流小笠原支流）、小川（清和源氏義光流）、三浦（平氏良文流） — 沼田頼輔『日本紋章学』656コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/656" },
    { en: "Yamanaka (Shigeno clan) · Nagata · Osawa (Seiwa Genji) — Japanese Heraldry (1926), frame 656",
      ja: "山中（滋野氏）、永田、大沢（清和源氏） — 『日本紋章学』（1926年）656コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/656" },
  ],
  aliases: ["pine bark", "stacked lozenges", "three lozenges"],
  construction: {
    en: "Three lozenges stood one on another, the middle one the largest, so that the two sides step in where they meet. The middle lozenge's corners are 1 to the left and right of the centre and 0.61 above and below it; the other two have their centres 0.44 above and below the centre, and their corners 0.53 to the left and right and 0.36 above and below their own centres.",
    ja: "三つの菱形を縦に重ね、真ん中を最も大きくして、重なるところで両側が内へ切れ込むようにします。中央の菱の角は、中心から左右に1、上下に0.61の距離にあります。上の菱と下の菱は、中心から0.44上と下に中心を置き、その角はそれぞれの中心から左右に0.53、上下に0.36の距離にあります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, third row, third column counted from the right: 松川菱 (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から三列目「松川菱」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    matsukawaBuild(c, "diamond", R, { cy: 44.2, w: 53.1, h: 36.3, mid: 61 });
  },
});

export const maruNiMatsukawaBishi = defineCrest({
  id: "maru-ni-matsukawa-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 43, where the book prints its pine-bark lozenges, has one plain (松川菱), one in outline (かげ松川ひし) and three and five together (三ッ松川ひし, 五ッ松川ひし), but none in a medium ring. The motif is the package's 松皮菱 matsukawa-bishi, measured from its cell, frame 43, right page, third row, third column counted from the right (松川菱), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6): the middle lozenge's side corners, its farthest points, reach 0.79 of the radius, the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の松皮菱が並ぶ43コマには、松皮菱（「松川菱」）、輪郭だけのもの（「かげ松川ひし」）、三つのもの（「三ッ松川ひし」）と五つのもの（「五ッ松川ひし」）はありますが、中輪に入ったものはありません。図柄は、このパッケージの「松皮菱」で、紋帳の43コマ、右頁、三段目、右から三列目の「松川菱」から寸法を測ったものです。大きさだけを変えて、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。真ん中の菱の左右の角がいちばん遠い点で、半径の0.79倍、輪の内側の白に届きます。",
  },
  name: { en: "Pine-bark lozenge in a circle", ja: "丸に松皮菱" },
  reading: "まるにまつかわびし",
  romaji: "maru ni matsukawa-bishi",
  frame: "ring-medium",
  motifs: matsukawaBishi.motifs,
  families: [],
  aliases: ["pine-bark lozenge in a ring", "中輪に松皮菱"],
  construction: { en: "The pine-bark lozenge set in a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "松皮菱を、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: matsukawaBishi.source,
  build(c) {
    matsukawaBuild(c, "diamond", c.ring("ring-medium") - RING_GAP, { cy: 44.2, w: 53.1, h: 36.3, mid: 61 });
  },
});

export const izutsu = defineCrest({
  id: "izutsu",
  measured: "Measured from the book's cell, in its pixels: the two upright bars 71 and 74.5 across and the two level bars 72.5 and 70, taken as 72; the square hole between their inner edges 65 across and 62.5 high, taken as 64; the level bars' ends 255 apart and the upright bars' ends 244 apart, taken as square, 249.6; so, from the middle, hole 32, bars' outer edges 104 and ends 124.8. The outermost corners stand on the outer circle.",
  name: { en: "Well curb", ja: "井筒" },
  reading: "いづつ",
  romaji: "izutsu",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [
    fam("Kitamura", "北村", "きたむら"),
  ],
  familySources: [
    { en: "Kitamura (Seiwa Genji, Nitta branch) — Japanese Heraldry (1926), frame 609",
      ja: "北村（清和源氏新田支流） — 『日本紋章学』（1926年）609コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/609" },
  ],
  aliases: ["well frame upright", "hira izutsu", "平井筒"],
  construction: {
    en: "Two upright bars and two level bars crossing square, each 0.58 of the length from a bar's end to the centre, their inner edges 0.26 from the centre, so a small square is left open in the middle; the ends stand out a sixth past the crossings. The outermost corners stand on the outer circle.",
    ja: "縦の棒二本と横の棒二本を、直角に組みます。棒の端から中心までの長さを1とすると、棒の幅は0.58、内側の辺は中心から0.26の位置にあり、真ん中に小さな四角い穴が残ります。棒の端は、交わるところから6分の1ほど外に出し、いちばん外の角は外円の上に置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "right page, second row, first column counted from the right: 平井筒 (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から一列目「平井筒」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    izutsuBuild(c, "well-frame", R, { inner: 32, outer: 104, end: 124.8 });
  },
});

export const maruNiIzutsu = defineCrest({
  id: "maru-ni-izutsu",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's well curbs, such as 平井筒 (frame 6, right page, second row, first column), have no ring, and none is in a ring. It is a plain geometric construction of four bars, set in the package's medium ring (rule 6). Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の井筒は、「平井筒」（6コマ、右頁、二段目、右から一列目）のように輪のないものだけで、輪に入った井筒はありません。棒を四本組んだ簡単な作図で、このパッケージの中輪（ルール6）に入れています。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  name: { en: "Well curb in a circle", ja: "丸に井筒" },
  reading: "まるにいづつ",
  romaji: "maru ni izutsu",
  frame: "ring-medium",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["izutsu ring", "well curb ring"],
  construction: {
    en: "The well curb, standing square, inside a ring about a tenth of the diameter thick, its outermost corners a narrow white from the ring.",
    ja: "辺を縦横にそろえた井筒を、直径の約10分の1の太さの輪の中に、いちばん外の角が輪に触れないよう少し離して収めます。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    izutsuBuild(c, "well-frame", inner - RING_GAP);
  },
});
