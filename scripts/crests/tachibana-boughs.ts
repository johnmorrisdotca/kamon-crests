import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/tachibana-boughs.ts";
import { yaeMukoTachibanaBuild } from "./drawn/yae-muko-tachibana.ts";
import { hanaTachibanaBuild } from "./traced/hana-tachibana.ts";
import { mitsuTachibanaKuzushiBuild } from "./traced/mitsu-tachibana-kuzushi.ts";
import { musubiTachibanaBuild } from "./traced/musubi-tachibana.ts";
import { korinTachibanaLeftBuild } from "./traced/korin-tachibana-left.ts";
import { edaTachibanaBuild } from "./traced/eda-tachibana.ts";
import { rokkakuTachibanaBuild } from "./traced/rokkaku-tachibana.ts";
import { uraTachibanaBuild } from "./traced/ura-tachibana.ts";
import { dakiTachibanaBuild } from "./traced/daki-tachibana.ts";
import { defineCrest } from "./util.ts";

export const tachibanaKuzushi = defineCrest({
  id: "tachibana-kuzushi",
  name: { en: "Stylized tachibana", ja: "橘崩し" },
  reading: "たちばなくずし",
  romaji: "tachibana kuzushi",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["橘くづし"],
  construction: {
    en: "Two crescent boughs extend from beside the flared stem and taper to a point above the fruit. A pointed leaf and two side leaves rise behind the fruit. Curved cuts on its face show the segments and three small marks show its calyx.",
    ja: "広がる茎の両側から三日月形の枝を上に伸ばし、実の上で先を細くします。実の後ろには、上に一枚、左右に二枚のとがった葉を置きます。実の表面に弧の切れ込みで房を入れ、がくを小さな三つの印で表します。",
  },
  measured: "The outer boughs in the print run from the top point nearly to the foot of the crest. Their outside span is about 315 pixels. The central fruit is about 170 pixels wide. The drawing mirrors the two sides and uses circular arcs for the boughs and their inner white cuts.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, first column from the right: 橘くづし", ja: "左頁、三段目、右から一列目「橘くづし」" }, read: "2026-11-26", measured: true },
  build: drawn.tachibanaKuzushiBuild,
});

export const itowaNiTachibana = defineCrest({
  id: "itowa-ni-tachibana",
  name: { en: "Tachibana in a thin ring", ja: "糸輪に橘" },
  reading: "いとわにたちばな",
  romaji: "itowa ni tachibana",
  frame: "ring-thread",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニたちばな"],
  construction: {
    en: "A broad orange and five pointed leaves fill a thread ring. The upper leaves fan upwards and two longer leaves spread beside the upright stem. The stem widens into a short foot.",
    ja: "糸輪の中に、幅広い橘の実と五枚のとがった葉を収めます。上の葉は上へ扇状に広がり、下の長い二枚は立った茎の両側に伸びます。茎の下端は短く広がります。",
  },
  measured: "The upper and lower pairs of leaves reach close to the thin printed circle. The stem descends from the calyx to a flared flat foot. The drawing regularises the broad leaf angles and uses the package's thread ring and a narrow white space around the upper leaf.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "right page, third row, fourth column from the right: 糸ワニたちばな", ja: "右頁、三段目、右から四列目「糸ワニたちばな」" }, read: "2026-11-26", measured: true },
  build: drawn.itowaTachibanaBuild,
});

export const korinTachibana = defineCrest({
  id: "korin-tachibana",
  name: { en: "Kōrin tachibana", ja: "光琳橘" },
  reading: "こうりんたちばな",
  romaji: "kōrin tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["光林橘"],
  construction: {
    en: "Three pointed leaves rise behind a broad fruit. A forward leaf partly covers the fruit on the left, and the branch slants down between the two lower leaves.",
    ja: "幅広い実の後ろに三枚のとがった葉を立てます。左手前の葉が実の一部に重なり、下の二枚の葉の間から枝が斜めに下がります。",
  },
  measured: "The glossed right-page cell sets the fruit, the large forward leaf and the slanting branch. The branch is slightly heavier and the upper leaves stand farther from the fruit.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "right page, fourth row, fourth column from the right: 光林橘", ja: "右頁、四段目、右から四列目「光林橘」" }, read: "2026-11-26", measured: true },
  build: drawn.korinTachibanaBuild,
});

export const kokumochiTachibana = defineCrest({
  id: "kokumochi-tachibana",
  name: { en: "Tachibana in a filled roundel", ja: "石持ち橘" },
  reading: "こくもちたちばな",
  romaji: "kokumochi tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持橘"],
  construction: { en: "Cut a folded tachibana fruit, five pointed leaves and a short forked foot out of a black disc. The remaining veins and folds show in black.", ja: "黒い円から、折り目のある橘の実と、先をとがらせた葉五枚、先が分かれた短い茎を白く抜きます。葉脈と折り目を黒く残します。" },
  measured: "The fruit occupies the upper middle of the roundel, with three pointed leaves above and two low lateral leaves. The field encloses the slender stem and its forked foot.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "right page, second row, fourth column from the right: 石持橘", ja: "右頁、二段目、右から四列目「石持橘」" }, read: "2026-11-26", measured: true },
  build(c) {
    drawn.kokumochiTachibanaBuild(c);
  },
});

export const yaeMukoTachibana = defineCrest({
  id: "yae-muko-tachibana",
  name: { en: "Double tachibana from the front", ja: "八重向こう橘" },
  reading: "やえむこうたちばな",
  romaji: "yae mukō tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重向ふ立ばな", "double tachibana seen from the front"],
  construction: {
    en: "Six pointed petals round a plain disc, each with a white rib from the disc nearly to its tip, and three short white arcs on the disc for the calyx. A petal is the lens two circles of one width share; each circle's centre is found with the compass set at that width on the petal's tip, where it cuts a circle about the crest's centre. Each petal lies over the next one clockwise, a white line clear of it, so one petal is drawn and stepped round six times, clockwise. The three marks are cut into the one disc.",
    ja: "無地の丸のまわりに、とがった花びらを六枚並べます。花びらには丸から先の近くまで白い筋を入れ、丸の上にはがくを表す短い白い弧を三つ入れます。花びらは同じ幅の二つの円が重なるレンズ形です。それぞれの円の中心は、コンパスをその幅に開いて花びらの先に当て、家紋の中心のまわりの円と交わるところに取ります。どの花びらも時計回りに次の花びらの上に重なり、白い線一本分あけるので、一枚を作図して時計回りに六回まわして置きます。三つの印は、一枚の丸の中に白く抜きます。",
  },
  measured:
    "From the cell, in its pixels (1.656 to a unit, the petals' tips on the layout circle). The disc's line is a circle 74.3 pixels about its centre, 44.9 units (ours: the white line round the disc runs from 43.5 to 46). The six ribs stand at 1, 62, 124, 180, 245 and 304 degrees, within 5 degrees of exact sixths (ours on them), and the tips at 157 to 160.5 pixels out (ours all on the layout circle). The half-width of a petal, the mean of the six, is 25.5 degrees at 115 pixels out, 18.3 at 125, 11.7 at 135 and 5.6 at 145; taking the print's lines to be 1.8 units wide, the circle through the tip that best fits those edges, and the line between the petals at 95 and 105 pixels out, has a radius of 83.5 and stands 52.5 from the centre (ours 82, struck from the tip where it cuts a circle of 52, the nearest whole widths that fit as well: the error is within half a percent of the best fit's); ours is then within 2 degrees of the mean edge from 63 units out to the tip, and the top and bottom petals of the print are about 2 degrees wider than ours and the four side petals about 2 degrees narrower, so near their tips our four side petals stand up to about 3 units outside the print's line on the side facing the notch between them. Near the disc the petals run into each other; in four of the five places where it can be seen, the line between two petals is the edge of the one counter-clockwise, so ours lays each petal over the next one clockwise (in the print the top petal also lies over the one to its left). The three marks on the disc bow towards the centre, about 12 units out and 30 units long, at about 0, 112 and 248 degrees (ours on thirds), each about a circle of radius 21. The print's lines are about 3 pixels wide, 1.8 units; ours are white lines 2.5 wide, the package's usual weight, 0.7 heavier. The label writes the name 八重向ふ立ばな, with 立ばな for たちばな; ours writes it 橘, as the package's other tachibana crests do, and keeps the label as an alias.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, first row, third column from the right: 八重向ふ立ばな", ja: "左頁、一段目、右から三列目「八重向ふ立ばな」" }, read: "2026-12-06", measured: true },
  build: yaeMukoTachibanaBuild,
});

export const hanaTachibana = defineCrest({
  id: "hana-tachibana",
  name: { en: "Flowering tachibana", ja: "花橘" },
  reading: "はなたちばな",
  romaji: "hana tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花たちばな"],
  construction: {
    en: "Two sprays bearing six buds each arch over a fruit with three pointed leaves behind it. Open cuts in the fruit mark the segments and three marks near its foot form the calyx.",
    ja: "つぼみが六つずつ付いた二本の枝が、三枚のとがった葉を背にした実の上へ弧を描きます。実には房の切れ込みを入れ、下の三つの印でがくを表します。",
  },
  note: {
    en: "Mirror the paired buds and keep the forks and caps visible in the print. Broaden the pointed side leaves to their printed span.",
    ja: "枝の左右をそろえ、つぼみの割れ目と先端を紋帳どおり描きます。左右の葉先は紋帳の幅まで広げます。",
  },
  measured: "Frame 20 L r1c1 gives an approximately 294-pixel-wide fruit-and-leaf span, a 168-pixel fruit and six buds on each side. Use the left-hand bud profiles and reflect them on the fruit axis. The stem outlines are widened to 4 page units and the small cuts to about 2.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, first row, first column from the right: 花たちばな", ja: "左頁、一段目、右から一列目「花たちばな」" }, read: "2026-12-09", vectorised: true },
  build: hanaTachibanaBuild,
});

export const mitsuTachibanaKuzushi = defineCrest({
  id: "mitsu-tachibana-kuzushi",
  name: { en: "Three stylized tachibana", ja: "三つ橘崩し" },
  reading: "みつたちばなくずし",
  romaji: "mitsu tachibana kuzushi",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ橘くづし"],
  construction: {
    en: "Three fruits face inwards around a round centre. The pointed outer leaves and the slimmer inner leaves follow the fruit they flank.",
    ja: "三つの実が丸い中心を向きます。外側のとがった葉と内側の細い葉を、実の両側に置きます。",
  },
  note: {
    en: "Repeat the upright fruit and leaf divisions in exact thirds. Keep the curved seams around the round hub and bring the paired leaf cuts to the outer tips.",
    ja: "上の実と葉の分かれ目を120度ずつ回します。丸い中心のまわりは曲がった境を残し、葉の切れ込みを外の先まで通します。",
  },
  measured: "The fruit is about 137 pixels across in the upright place, and the round hub is about 43 pixels across. Use a 26-unit hub and three 120° turns. Mirror the upright fruit and its leaves after cleaning the woodblock breaks.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, first row, second column from the right: 三ッ橘くづし", ja: "左頁、一段目、右から二列目「三ッ橘くづし」" }, read: "2026-12-09", vectorised: true },
  build: mitsuTachibanaKuzushiBuild,
});

export const mukaiTachibana = defineCrest({
  id: "mukai-tachibana",
  name: { en: "Facing mandarin oranges", ja: "向かい橘" },
  reading: "むかいたちばな",
  romaji: "mukai tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひたちばな"],
  construction: {
    en: "Two fruits face each other across a small angular crossing. Long bowed leaves extend from their stems and taper at the sides.",
    ja: "二つの実が、枝が小さく角ばって交わる所を挟んで向かい合います。茎から長い弧を描く葉が伸び、両側で細くなります。",
  },
  note: {
    en: "Turn the two halves by 180° and join their crossing. Keep the small diamond openings and the white seams between the boughs.",
    ja: "下半分は上半分を180度回した形にして、枝の交わりをつなげます。小さな菱形のあきと枝の間の白を残します。",
  },
  measured: "The upper and lower fruit bodies are about 134 and 141 print pixels wide, excluding their leaves and the crossing. Use the upper profile for both, at 180° apart. The paired bowed leaves and the small crossing follow the same cell.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, second row, first column from the right: むかひたちばな", ja: "左頁、二段目、右から一列目「むかひたちばな」" }, read: "2026-12-09", vectorised: true },
  build: musubiTachibanaBuild,
});

export const korinTachibanaLeft = defineCrest({
  id: "korin-tachibana-left",
  name: { en: "Kōrin tachibana (left-page design)", ja: "光琳橘（左頁）" },
  reading: "こうりんたちばな",
  romaji: "kōrin tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["光林橘", "光琳橘", "左頁の光琳橘"],
  construction: {
    en: "A narrow tip and two side leaves rise over the fruit. Its straight stem finishes in crossing branches, with a longer branch to the right.",
    ja: "細い先の葉と左右の葉が実の上に出ます。まっすぐ下る茎の先で枝が交わり、右の枝は長く伸びます。",
  },
  note: {
    en: "The name in the book also appears on the right page, on a different drawing. The leaf curves and crossed foot follow the left-page drawing.",
    ja: "紋帳の右頁にも同じ名の別の図があります。葉の曲がりと枝が交わる足元は左頁の図に従いました。",
  },
  measured: "The dark left-page print gives a fruit about 152 pixels wide with three marks, an upright leaf and two unequal lower leaves. Keep the leaves' different bends, the upright stem and the crossed foot. Fill the fruit, leave the three marks white and smooth the ragged edges.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, second row, second column from the right: 光林橘", ja: "左頁、二段目、右から二列目「光林橘」" }, read: "2026-12-09", vectorised: true },
  build: korinTachibanaLeftBuild,
});

export const edaTachibana = defineCrest({
  id: "eda-tachibana",
  name: { en: "Tachibana branch", ja: "枝橘" },
  reading: "えだたちばな",
  romaji: "eda tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["枝立花"],
  construction: {
    en: "A bent branch divides beside a single tilted fruit. The long leaves keep their white folds and the lowest leaf folds over itself.",
    ja: "曲がった枝が、傾いた実の脇で分かれます。長い葉の白い折り目と、いちばん下の葉の折り返しを残します。",
  },
  note: {
    en: "Keep the unequal forks and the slant of the fruit. The white cuts follow the printed folds.",
    ja: "枝の分かれ方と実の傾きを残します。白い切れ込みは紋帳の折り目に沿います。",
  },
  measured: "The cell places the orange about halfway up its roughly 285-pixel outline and sets the upper forks and the lower folded leaf at different angles. Smooth the ink edges at the forks and retain the separate fruit cuts and folded leaf.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, second row, third column from the right: 枝立花", ja: "左頁、二段目、右から三列目「枝立花」" }, read: "2026-12-09", vectorised: true },
  build: edaTachibanaBuild,
});

export const rokkakuTachibana = defineCrest({
  id: "rokkaku-tachibana",
  name: { en: "Hexagonal tachibana", ja: "六角橘" },
  reading: "ろっかくたちばな",
  romaji: "rokkaku tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["六角たちばな"],
  construction: {
    en: "Three outward-facing fruits fill alternating corners of a hexagon. Pointed leaves divide the spaces between them, around a small central opening.",
    ja: "外を向く実三つを六角形の角一つおきに置きます。実の間をとがった葉で分け、中心は小さく白く残します。",
  },
  note: {
    en: "Give the hexagon equal sides and turn the three fruits by equal thirds. Keep the white seams between fruit and leaves.",
    ja: "六角の辺をそろえ、実を120度ずつ回します。実と葉の境の白を残します。",
  },
  measured: "The frame 20 outline has six approximately equal sides and three fruit bodies in alternate corners. Use the package's radius 96 for the hexagon and repeat the upper fruit at 120° and 240°. Leaves and the corner cut follow the upright position.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, fourth row, first column from the right: 六角たちばな", ja: "左頁、四段目、右から一列目「六角たちばな」" }, read: "2026-12-09", vectorised: true },
  build: rokkakuTachibanaBuild,
});

export const uraTachibana = defineCrest({
  id: "ura-tachibana",
  name: { en: "Reverse tachibana", ja: "裏橘" },
  reading: "うらたちばな",
  romaji: "ura tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うらたちばな"],
  construction: {
    en: "Five pointed leaves surround the plain back of the fruit. Two short ribs run down to the flared foot beside its central point.",
    ja: "五枚のとがった葉で実の裏を囲みます。実の下の尖った部分の両側には、広がった足まで短い筋が伸びます。",
  },
  note: {
    en: "Mirror the upper and lower pairs of leaves. Keep the lower leaf tips distinct from the stem and leave the fruit plain.",
    ja: "上下の葉を一対ずつ左右でそろえます。下の葉先は茎と分け、実の裏に模様は入れません。",
  },
  measured: "The printed upper leaves span about 299 pixels, and the unmarked fruit is about 211 pixels wide. Align the two leaf pairs and the foot with the central leaf and leave paper between the lower leaves and the fruit.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, fourth row, second column from the right: うらたちばな", ja: "左頁、四段目、右から二列目「うらたちばな」" }, read: "2026-12-09", vectorised: true },
  build: uraTachibanaBuild,
});

export const dakiTachibana = defineCrest({
  id: "daki-tachibana",
  name: { en: "Embracing tachibana", ja: "抱き橘" },
  reading: "だきたちばな",
  romaji: "daki tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき立花"],
  construction: {
    en: "Two fruits rise between long enclosing leaves. Their stems cross above two cut ends at the foot.",
    ja: "二つの実が、抱きかかえるような長い葉の間から立ち上がります。茎は切り口の上で交差します。",
  },
  note: {
    en: "Mirror the paired fruits and leaves. Keep the front and back stalks distinct at their crossing.",
    ja: "実と葉を左右でそろえます。茎が交差するところでは前後を分けて描きます。",
  },
  measured: "The paired fruits are about 86 and 91 print pixels wide. Reflect one fruit and its leaf group on the upright axis, keeping the central parted leaf and the separate ends of the crossing stalks.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, fourth row, third column from the right: だき立花", ja: "左頁、四段目、右から三列目「だき立花」" }, read: "2026-12-09", vectorised: true },
  build: dakiTachibanaBuild,
});
