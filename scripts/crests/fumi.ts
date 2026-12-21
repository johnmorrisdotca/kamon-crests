import { SHINSEN_MONCHO } from "./books.ts";
import { hirakiBumiBuild, maruNiFumiBuild, tamazusaBuild } from "./drawn/fumi.ts";
import { defineCrest } from "./util.ts";

export const tamazusa = defineCrest({
  id: "tamazusa",
  name: { en: "Angular folded letter", ja: "たまづさ" },
  reading: "たまづさ",
  romaji: "tamazusa",
  frame: "none",
  motifs: [{ motif: "folded-letter", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["たまずさ"],
  construction: {
    en: "A narrow strip crosses the top and opens into two slanting tails. Straight white seams show the folds.",
    ja: "細い帯を上で折り重ね、両端を斜め下に開きます。折り目は細い直線を白く抜いて表します。",
  },
  measured: "The print has a short level top, a small triangular turn just below it, and two oblique ends separated by an open underside. The name keeps the printed kana.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, fourth row, second column from the right: たまづさ", ja: "左頁、四段目、右から二列目「たまづさ」" }, read: "2026-11-26", measured: true },
  build: tamazusaBuild,
});

export const hirakiBumi = defineCrest({
  id: "hiraki-bumi",
  name: { en: "Opened letter", ja: "開き文" },
  reading: "ひらきぶみ",
  romaji: "hiraki bumi",
  frame: "none",
  motifs: [{ motif: "folded-letter", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ひらきふみ"],
  construction: {
    en: "A broad sheet opens to the left of a bowed roll, with shallow waves along its top and foot. A white fold separates the sheet from the roll, and a flattened spiral opens on the roll's top face. The print's asymmetry is preserved. The top and foot are each four shallow arcs through the measured changes of direction. The chosen radii from left to right are 59, 52, 46 and 56 above, and 67, 37, 43 and 41 below, with centres on the perpendicular bisectors of their endpoints. The tiny doubled line at the upper left is included in the turned shoulder's outline. The chosen radius 465 gives the measured bow on each side of the fold. The two edges are set 3 units apart across the sheet. The near-upright left edge and its shoulder were matched with radii 920 and 31. The roll sides and foot were matched with radii 290, 240, 24 and 61. The roll face takes radii 24 and 26 above and below, with radius 3 at both corners and a 1.5-unit break along its underside. The spiral is centred 59 right and 55 up, with a 3-degree tilt. Four arcs of radii 18, 16, 12 and 8 approximate its measured windings, leaving a 1.55-unit white gap.",
    ja: "ゆるく曲がった巻きの左に、広い紙が開きます。紙の上下のふちは浅く波打ちます。紙と巻きの間に白い折り目があり、巻きの上には横長の渦が見えます。図の左右でちがう形をそのまま残しました。紙は上端の幅が約111、下端が約98、左の高さが約108です。上下のふちは向きが変わるところを測り、それを通る浅い弧を四本ずつ使いました。半径は左から、上が59、52、46、56、下が67、37、43、41です。それぞれの中心は両端から等しい距離にあります。左上の短い二重線は、左上の折れの輪郭にまとめています。折り目は上から下へ約17左に寄り、途中でさらに左へ約3ふくらみます。この曲がりに合う半径465の弧を使い、二本のふちの間を横に3空けました。ほぼ縦の左端と肩には、図に合わせて半径920と31を選びました。巻きの右のふちと下端には半径290、240、24、61を選びました。巻きの上の面は図で幅約36、高さ約17で、右が少し高くなります。上下に半径24と26、両角に半径3の弧を使い、その面の下のふちに沿って幅1.5の白を残しました。渦の中心は右へ59、上へ55、傾きは3度です。図の巻きに合わせて半径18、16、12、8の弧をつなぎ、幅1.55の白を残しました。",
  },
  measured: "At the drawing's scale the sheet is about 111 across at the top and 98 at the foot, and its left edge is about 108 high. The centre fold shifts about 17 units left from top to bottom and bows about 3 farther left halfway down. The roll's face is about 36 wide by 17 high and tilts slightly upward to the right.",
  note: {
    en: "The original's shallow waves and flattened spiral are kept.",
    ja: "図にある紙の浅い波と、横長の渦を残しました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, second row, third column from the right: ひらきふみ", ja: "左頁、二段目、右から三列目「ひらきふみ」" }, read: "2026-12-08", measured: true },
  build: hirakiBumiBuild,
});

export const maruNiFumi = defineCrest({
  id: "maru-ni-fumi",
  name: { en: "Folded letter in a circle", ja: "丸に文" },
  reading: "まるにふみ",
  romaji: "maru ni fumi",
  frame: "ring-medium",
  motifs: [{ motif: "folded-letter", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸にふみ"],
  construction: {
    en: "A folded letter in a ring. One broad sheet lies behind, leaning to the right, with a narrow strip folded out along its right edge. In front of it, on the left, the paper is folded over in two leaves, an upper and a lower, which part along a bowed fold; a small corner is turned over at the upper left, a smaller one hangs where the two leaves meet at the left, and a narrow fold shows at the foot. The print's uneven shape is kept. Every edge is a ruled line or one arc through the points measured in the cell: the broad sheet's right edge is two arcs of radius 183 and 735 of the cell's pixels, the long edge where the leaves lie on the sheet 342, the fold between the leaves 199, the upper leaf's side and top 595 and 200, the turned corner 55 and the narrow fold 140. Each fold is a white line beside the edge of the leaf on top. The letter is enlarged until its farthest corner, the strip's, meets the white inside the ring.",
    ja: "折りたたんだ文を、輪に入れます。うしろに広い紙が一枚、右へ傾いてあり、その右のふちに細い帯が折り返されて出ています。手前の左側では、紙が上と下の二枚に折り重なり、二枚はゆるく曲がった折り目で分かれます。左上には小さく折り返した角があり、左で二枚が出会うところにはさらに小さな角が下がり、下には細い折りが見えます。図の左右でちがう形をそのまま残しました。ふちはどれも、図で測った点を通る直線か、一本の弧です。広い紙の右のふちは、図のピクセルで半径183と735の二本の弧、二枚が広い紙に重なる長いふちは半径342、二枚の間の折り目は199、上の一枚の横と上は595と200、折り返した角は55、下の細い折りは140です。折り目は、上になる紙のふちのすぐ外に、細い白い線で表します。文は、いちばん外の角（帯の角）が輪の内側の白にとどくまで大きくします。",
  },
  measured: "Frame 32, left page, row 1, column 3 from the right, in the frame's own pixels from the middle of the printed lines, x to the right and y up from the middle of the cell's ring (its inner line is 144.5 from the middle, its outer line 153.5). The corners: the upper left (-77, 110.5); the upper right (31, 130.5); the strip (73, 79.5), (106, 82), (137.8, -23.5) and back to the sheet near (112, -25); the sheet's right corner (121.5, -66.5); the foot (15, -137), the notch (-1.4, -121) and the lower leaf's foot (-9.5, -138); its left corners (-104, -81) and (-98, -46); the small corner (-106, -35) and (-93, -30); the upper leaf (-127, -41.5) and (-115.5, 67.5), and the turned corner's (-92, 78). The edges meet at (-47, 89), (3, 3) and (23, -69). Points read along each curved edge lie within 1.5 pixels of its arc, and within 2.3 for the fold between the leaves. The print's top edge bows up by about 2 pixels and the lower leaf's long edge wavers by as much; both are ruled straight here, and the strip's upper corner, a little blunt in the print, is sharp. The farthest corner is the strip's, 139.8 from the middle, where the cell's ring begins at 144.5: the cell's thin ring almost touches the letter. Here the ring is the package's medium ring with its white, so the letter is drawn at 0.54 of a unit to the pixel and reaches 75.7.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, first row, third column from the right: 丸にふみ", ja: "左頁、一段目、右から三列目「丸にふみ」" }, read: "2026-12-21", measured: true },
  build: maruNiFumiBuild,
});
