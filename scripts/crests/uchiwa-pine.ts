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
    en: "Two curved blades frame seven eyelets and crossed laces. The cutouts keep the loops and the two tassels distinct.",
    ja: "巻いた二枚の間に七つの穴があり、紐が交差します。輪になった紐と形の異なる二つの房は、白く抜いて描き分けます。",
  },
  construction: {
    en: "Two lobes of the fan blade curve around the diagonal joining the two end tabs. Each lobe uses the curved edges read from its own side of the print. The cord loops pass behind the lobes, and two long diagonal runs cross the seven-eyelet lacing. The outlined bands are filled and the openings between the bands stay white. Tassels at the upper right and bottom retain their differently shaped heads.",
    ja: "扇の左右が、両端の飾りを結ぶ斜めの線をはさんで巻いています。左右の外側と内側の弧は、それぞれ紋帳の線を測って引きます。輪になった紐は扇の後ろを通り、間には七つの穴を結ぶ紐と、斜めに長く走る二本の紐があります。二重線で囲まれた帯は塗り、帯の間は白く抜きます。右上と下の房は、別々の形を残しています。",
  },
  measured: "The centre of the two rounded lobes is about (144, 164) pixels in the crop, with the left and right extremes about 123 and 115 pixels away on opposite diagonals. The two curling bands were measured separately: the upper reaches crop y = 37 pixels and the lower y = 282. Their bands run 12 to 17 pixels wide along their widest curved edges. The seven open points of the diagonal fastening stand where they do in the cell and are regularised to 9-pixel outer and 4.5-pixel inner radii. The 4.5-pixel cords, two long lace runs and differently tapered tassels are measured from the same cell. The blade bands, tabs and cord bands are read as ink and the spaces between them are paper. The design is scaled at 0.506 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, fourth row, first column from the right: ぐんばいうちは", ja: "右頁、四段目、右から一列目「ぐんばいうちは」" }, read: "2026-12-09", measured: true },
  build: gunbaiUchiwaBuild,
});
