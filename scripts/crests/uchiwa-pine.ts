import { gunbaiUchiwaBuild } from "./drawn/gunbai-uchiwa.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { nakatsuUchiwaBuild } from "./drawn/nakatsu-uchiwa.ts";
import { tsuruUchiwaBuild } from "./drawn/tsuru-uchiwa.ts";
import { defineCrest } from "./util.ts";

export const nakatsuUchiwa = defineCrest({
  id: "nakatsu-uchiwa",
  name: { en: "Nakatsu round fan", ja: "中津団扇" },
  reading: "なかつうちわ",
  romaji: "nakatsu uchiwa",
  frame: "none",
  motifs: [{ motif: "round-fan", count: 1, arrangement: "single" }, { motif: "pine", count: 10, arrangement: "rows" }],
  families: [],
  aliases: ["中津うちは"],
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, third row, fourth column from the right: 中津うちは", ja: "左頁、三段目、右から四列目「中津うちは」" }, read: "2026-11-27", measured: true },
  measured: "One upright handle divides the two rounded paper faces. Each retains a separate narrow rim and five evenly spaced pine crowns with spreading feet. The two sides are balanced at the central handle.",
  construction: {
    en: "Rule a central handle and strike a matching face on either side. Leave a narrow white seam inside each rim. Place five pines from top to bottom on each face and rule the strokes on their crowns.",
    ja: "中央の柄を引き、左右同じ地紙を弧で打ちます。ふちの内側には細い白筋を残します。各面に松を上から五つ置き、松葉の筋を引きます。",
  },
  build: nakatsuUchiwaBuild,
});

export const tsuruUchiwa = defineCrest({
  id: "tsuru-uchiwa",
  name: { en: "Round fan with a leafy vine", ja: "蔓団扇" },
  reading: "つるうちわ",
  romaji: "tsuru uchiwa",
  frame: "none",
  motifs: [{ motif: "round-fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["団扇", "うちは"],
  note: {
    en: "The book calls this fan simply うちは. Its paper carries a two-leaf vine, distinct from the package's ribbed round fan.",
    ja: "紋帳では「うちは」と書かれています。地紙には二枚の葉のついた蔓があり、骨のある団扇とは別の図柄です。",
  },
  construction: {
    en: "A rounded paper face joins an upright handle with a rounded foot. One white line follows the pointed socket from edge to edge. The print is an outline on white paper; here the paper is ink, and the vine, its arrow-barbed left end and both leaves are cut out white, divided by the dark curves of their veins. The vine runs from the barbed end to two differently shaped leaves. The paper and handle are made symmetric about the handle axis, and the leaves and stem keep their separate positions from the print. The paper's shoulders are drawn squarer than the print's, and each leaf has nine straight fan veins where the print has fewer, branched ones.",
    ja: "丸い地紙の下に、先を丸めたまっすぐな柄をつなぎます。とがった柄の付け根に沿って、端から端まで白い筋を一本通します。紋帳は白い紙に線で描いた図ですが、ここでは地紙を墨で塗り、蔓と、矢のように先が返った左の端と、二枚の葉を白く抜いて、曲がった黒い葉脈で分けます。蔓は返しのある端から、形の違う二枚の葉へ伸びます。地紙と柄は柄の軸で左右対称にそろえ、葉と蔓の位置はそれぞれ紋帳のとおりに残します。地紙の肩は紋帳より角ばらせ、葉の葉脈は、紋帳より少ない枝分かれの筋の代わりに、それぞれ九本のまっすぐな筋にしています。",
  },
  measured: "The measurements are from the middle of the lines in the 1892 cell, with the handle on crop x = 162. The rounded paper is about 273 pixels wide as printed and 266 once made symmetric, and 234 high, and the 24-pixel handle projects about 70 pixels below it. The paper shoulders differ in reach by about 8 pixels and are made equal. The opening at the root of the handle is 150 pixels across and its point rises 34 pixels above its ends. The leaves are about 85 by 75 and 64 by 67 pixels, and the uneven veins' tips keep the positions read from the cell. The main stem is 6 to 9 pixels across, regularised to 7, and the upper branch is 6. The leaf veins and socket line are drawn 3.2 and 3.7 pixels wide. One crop pixel corresponds to 0.61 page units.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, third row, second column from the right: うちは", ja: "右頁、三段目、右から二列目「うちは」" }, read: "2026-12-09", measured: true },
  build: tsuruUchiwaBuild,
});

export const gunbaiUchiwa = defineCrest({
  id: "gunbai-uchiwa",
  name: { en: "War fan", ja: "軍配団扇" },
  reading: "ぐんばいうちわ",
  romaji: "gunbai uchiwa",
  frame: "none",
  motifs: [{ motif: "war-fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ぐんばいうちは", "signal fan", "military fan"],
  note: {
    en: "Two curling bands frame seven eyelets and crossed laces, with tied cord loops behind them and a tassel at each end. The crest is drawn in line, as the book prints it: every band, cord, tab and tassel is an outline with paper inside.",
    ja: "巻いた二本の帯の間に七つの穴があり、紐が交差します。後ろには結んだ紐の輪があり、両端に房が付きます。紋帳と同じように線で描き、帯も紐も飾りも房も、中は白い紙のままです。",
  },
  construction: {
    en: "Every printed line is drawn down its middle as a run of arcs. The outlines of the two curling bands and of the two end tabs are 2 units wide, and the cords, the laces, the small pointed piece tied to the upper-left eyelet and the tassels are 1.5. The seven eyelets are equal rings at the middles of their printed holes. The bands, cords, tabs and tassel heads stay open, as the book prints them, and nothing is filled. Where the print runs the lower tab and tassel into the frame line of its cell, they are closed along that line.",
    ja: "紋帳の線を一本ずつ、線のまん中を通る弧をつないで描きます。巻いた二本の帯と両端の飾りの輪郭は幅2単位、紐と、かがりの紐と、左上の穴につながる小さなとがった形と、房は幅1.5単位です。七つの穴は、紋帳の穴のまん中に置いた同じ大きさの輪です。帯、紐、飾り、房の頭は紋帳のとおり線だけで描き、中は塗りません。下の飾りと房は紋帳ではコマの枠の線につながっているので、その線に沿って閉じます。",
  },
  measured: "The lines are read from the 1892 cell in a crop that starts at (3480, 1200) of the frame, about the crest's middle at (175, 180), at 0.506 page units per pixel. Each printed line was thinned to its middle, and 236 arcs were fitted to those middles, each within about 1 pixel of its line. The outlines of the bands and tabs print 4 to 5 pixels wide and are drawn 4, as are the six ribs of the upper tassel; the cords and laces print about 3 and are drawn 3. The seven eyelet holes print with radii of 4.9 to 6.5 pixels and are made equal at 5.5, in rings 4 pixels wide. Two short breaks in the print are joined: the knob of the lower tassel where its cord enters, and the long lace just below the top eyelet. The frame line hides the bottom-left corner of the lower tab, which is closed with two short lines.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, fourth row, first column from the right: ぐんばいうちは", ja: "右頁、四段目、右から一列目「ぐんばいうちは」" }, read: "2026-12-21", measured: true },
  build: gunbaiUchiwaBuild,
});
