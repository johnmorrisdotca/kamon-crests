import { gunbaiUchiwaBuild } from "./drawn/gunbai-uchiwa.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { nakatsuUchiwaBuild } from "./drawn/nakatsu-uchiwa.ts";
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
