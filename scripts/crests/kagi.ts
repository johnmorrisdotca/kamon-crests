import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiChigaiKagiBuild } from "./drawn/chigai-kagi.ts";
import { kagiBishiBuild, kagiBuild, maruNiHitotsuKagiBuild } from "./drawn/kagi-bishi.ts";
import { defineCrest } from "./util.ts";

export const kagiBishi = defineCrest({
  id: "kagi-bishi",
  name: { en: "Key lozenge", ja: "鍵菱" },
  reading: "かぎびし",
  romaji: "kagi bishi",
  frame: "none",
  motifs: [{ motif: "key", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["かぎびし"],
  construction: {
    en: "Rule the first key's shaft inward along a broad lozenge and pierce its wide outer grip. Turn the second key halfway around the centre. The two inner tips meet the opposite shafts and enclose a white lozenge.",
    ja: "横長の菱に沿って、一本目の鍵の軸を内側へ折り、外側の太い持ち手に穴をあけます。二本目は中心から半回転させて置きます。内側の先端が互いの軸に合い、白い菱を囲みます。",
  },
  measured: "Across the centre the cell has three bands on each side, reaching about 88, 52 and 20 units from the middle on the 200-unit page. The diagonals rise about 4 for every 5 across. The shafts are about 6 units wide and the grips about 10, each with a small pin opening of radius about 2. Opposite bands and the angles of their corners are matched by a half turn.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, first row, fourth column from the right: かぎびし", ja: "右頁、一段目、右から四列目「かぎびし」" }, read: "2026-11-27", measured: true },
  build: kagiBishiBuild,
});

export const maruNiHitotsuKagi = defineCrest({
  id: "maru-ni-hitotsu-kagi",
  name: { en: "Single key with cords in a circle", ja: "丸に一つ鍵" },
  reading: "まるにひとつかぎ",
  romaji: "maru ni hitotsu kagi",
  frame: "ring-medium",
  motifs: [{ motif: "key", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ一ッかぎ"],
  construction: {
    en: "Rule the key from its rounded shaft into a rectangular spiral. Leave a small eye at the foot of the shaft. Loop the cords below the head and to each side, with a tassel at each outer end. Strike the enclosing ring.",
    ja: "丸い軸の先から、角を曲がりながら内へ巻く鍵を引きます。軸の下に小さな穴をあけます。鍵の頭の下と軸の両側に紐を巻き、二つの端に房を付け、外に輪を打ちます。",
  },
  measured: "The cell's ring is about 322 pixels across. The head of the key covers about 123 by 83 pixels and the shaft is about 13 pixels wide. On the working page the head is about 68 units wide and 41 high, with a rail 7.4 units wide. The ring's catalogue weight follows the printed band, and the cords remain off the ring.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, third row, third column from the right: 丸ニ一ッかぎ", ja: "右頁、三段目、右から三列目「丸ニ一ッかぎ」" }, read: "2026-11-27", measured: true },
  build: maruNiHitotsuKagiBuild,
});

export const kagi = defineCrest({
  id: "kagi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints a single key only in a ring, 丸ニ一ッかぎ (frame 17, right page, third row, third column from the right), the package's maru-ni-hitotsu-kagi; its other keys are two crossed in a ring and two bent into a lozenge. This is that cell's key and cords without the ring, moved onto the centre and 1.19 times the size, so that the farthest tassel stands just inside the layout circle.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の鍵一つの図は、輪に入った「丸ニ一ッかぎ」（17コマ、右頁、三段目、右から三列目。このパッケージの「丸に一つ鍵」）だけで、ほかの鍵の図は、輪の中で二本を交差させた形と、二本を菱に折った形です。この紋は、その図の鍵と紐を輪なしで描いたものです。中心に合わせて置き、大きさは1.19倍で、いちばん外の房が外の円のすぐ内側にとどきます。",
  },
  name: { en: "Key with cords", ja: "鍵" },
  reading: "かぎ",
  romaji: "kagi",
  frame: "none",
  motifs: [{ motif: "key", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かぎ", "一つ鍵", "single key"],
  construction: {
    en: "Rule the key from its rounded shaft into a rectangular spiral, with no ring. Leave a small eye at the foot of the shaft. Loop the cords below the head and to each side, with a tassel at each outer end.",
    ja: "丸い軸の先から、角を曲がりながら内へ巻く鍵を、輪なしで引きます。軸の下に小さな穴をあけます。鍵の頭の下と軸の両側に紐を巻き、二つの端に房を付けます。",
  },
  build: kagiBuild,
});

export const maruNiChigaiKagi = defineCrest({
  id: "maru-ni-chigai-kagi",
  name: { en: "Crossed keys with a cord in a circle", ja: "丸に違い鍵" },
  reading: "まるにちがいかぎ",
  romaji: "maru ni chigai kagi",
  frame: "ring-medium",
  motifs: [{ motif: "key", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["丸に違ひ鍵"],
  construction: {
    en: "Two keys cross, with their square spiral heads at the upper left and right and their broad grips below. The key that rises to the right lies over the other. Each head winds inwards in right angles, with two steps in its outer turn, and each grip has a small eye at its foot. Beneath the keys a cord hangs in two short curves from the two eyes to the middle and carries two loops with two gourd-shaped knots between them. Strike the enclosing ring.",
    ja: "二本の鍵を交差させ、角ばって巻く頭を左右の上に、太い持ち手を下に置きます。右上へ伸びる鍵が上になります。頭は直角に曲がりながら内へ巻き、外の一巻きに段を二つ付けます。持ち手の下の端には小さな穴をあけます。鍵の下で、二つの穴から紐を短い弧にして真ん中へ垂らし、紐に輪を二つ、その間にひょうたん形の結びを二つ付けます。外に輪を打ちます。",
  },
  measured: "The cell's ring is about 311 pixels across, and its band measures about 14 to 15 units; the package's standard medium ring, 16.8 wide, is drawn. The shafts run at 50 degrees to the level and cross about 10 units above the centre. Each neck is 7.4 units wide. The two grips are printed about 14 and 19 wide and are drawn 16.4. The head's sides are drawn square to the shaft, where the print leans them by about 3 degrees. The keys are drawn at 0.97 of the measured size, so that the heads, which touch the ring in the print, stand clear of it. The cord, its loops and its knots are a reading of a small and blurred print: they are drawn evenly about the middle, the loops 11 units wide and 21 high and the knots 17 high, each knot's two lobes joined at a waist as printed. The cord is 3 wide, the width of the print's cord line, and hangs as printed in two short curves, each an arc of radius 40 from a grip's eye down and up to the middle beneath the knots.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, fourth row, third column from the right: 丸に違ひ鍵", ja: "右頁、四段目、右から三列目「丸に違ひ鍵」" }, read: "2026-12-22", measured: true },
  build: maruNiChigaiKagiBuild,
});
